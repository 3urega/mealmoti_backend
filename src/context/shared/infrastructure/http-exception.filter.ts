/**
 * IMPORTS - Importaciones necesarias para el filtro de excepciones
 *
 * ExceptionFilter: Interfaz que define el contrato para los filtros de excepciones en NestJS.
 *                  Todos los filtros de excepciones deben implementar esta interfaz.
 *
 * Catch: Decorador que indica qué tipos de excepciones debe capturar este filtro.
 *        Si no se especifica ningún tipo (como aquí con @Catch()), captura TODAS las excepciones.
 *
 * ArgumentsHost: Proporciona acceso al contexto de ejecución (HTTP, WebSocket, gRPC, etc.).
 *                Permite obtener información sobre la solicitud actual.
 *
 * HttpException: Clase base de NestJS para excepciones HTTP. Todas las excepciones HTTP de NestJS
 *                (BadRequestException, NotFoundException, etc.) extienden de esta clase.
 *
 * HttpStatus: Enum que contiene todos los códigos de estado HTTP (200, 400, 404, 500, etc.).
 *
 * Request, Response: Tipos de Express que representan la solicitud y respuesta HTTP.
 */
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * DECORADOR @Catch()
 *
 * Sin argumentos: Captura TODAS las excepciones que ocurran en la aplicación.
 *
 * Si quisieras capturar solo excepciones específicas, podrías hacer:
 * - @Catch(HttpException) - Solo excepciones HTTP de NestJS
 * - @Catch(BadRequestException) - Solo excepciones de BadRequest
 * - @Catch(Error) - Solo errores de JavaScript estándar
 *
 * Al no especificar nada, este filtro actúa como un "catch-all" global,
 * capturando cualquier error que no haya sido manejado por otros filtros más específicos.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  /**
   * MÉTODO catch() - Punto de entrada del filtro
   *
   * Este método se ejecuta automáticamente cuando se lanza una excepción en cualquier
   * parte de la aplicación (controladores, servicios, middlewares, etc.).
   *
   * @param exception: unknown - La excepción que se lanzó. Es 'unknown' porque puede ser
   *                            cualquier tipo: HttpException, Error, string, objeto, etc.
   *                            NestJS no garantiza qué tipo de excepción será.
   *
   * @param host: ArgumentsHost - Proporciona acceso al contexto de ejecución. Permite
   *                              obtener información sobre el tipo de aplicación (HTTP, WS, etc.)
   *                              y acceder a los objetos Request/Response.
   *
   * ¿Por qué 'unknown' y no 'Error'?
   * - En JavaScript/TypeScript, cualquier cosa puede ser lanzada: strings, objetos, números, etc.
   * - NestJS permite lanzar cualquier tipo de excepción, no solo instancias de Error.
   * - Usar 'unknown' fuerza a verificar el tipo antes de usarlo (type-safe).
   */
  catch(exception: unknown, host: ArgumentsHost) {
    /**
     * PASO 1: Obtener el contexto HTTP
     *
     * host.switchToHttp() convierte el ArgumentsHost genérico al contexto HTTP específico.
     * Esto es necesario porque NestJS puede ejecutarse en diferentes contextos:
     * - HTTP (Express/Fastify)
     * - WebSockets
     * - gRPC
     * - GraphQL
     *
     * Al hacer switchToHttp(), obtenemos un objeto que nos permite acceder a los objetos
     * Request y Response de Express, que son específicos del contexto HTTP.
     */
    const ctx = host.switchToHttp();

    /**
     * PASO 2: Extraer los objetos Response y Request
     *
     * getResponse<Response>(): Obtiene el objeto Response de Express.
     *                          Este objeto nos permite enviar la respuesta HTTP al cliente.
     *                          Usamos el tipo genérico <Response> para tener autocompletado
     *                          y type-safety de TypeScript.
     *
     * getRequest<Request>(): Obtiene el objeto Request de Express.
     *                        Este objeto contiene toda la información de la solicitud HTTP:
     *                        - URL, método (GET, POST, etc.)
     *                        - Headers, query params, body
     *                        - Información del cliente (IP, user-agent, etc.)
     *
     * ¿Por qué necesitamos estos objetos?
     * - Para leer información de la solicitud (URL, método) y usarla en logs/respuestas
     * - Para enviar una respuesta HTTP estructurada al cliente
     */
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    /**
     * PASO 3: Determinar el código de estado HTTP
     *
     * Lógica:
     * 1. Verificamos si la excepción es una HttpException de NestJS
     *    - Si es así, usamos el código de estado que viene con la excepción
     *    - Ejemplo: BadRequestException → 400, NotFoundException → 404
     *
     * 2. Si NO es una HttpException (puede ser un Error genérico, un string, etc.):
     *    - Asumimos que es un error interno del servidor (500)
     *    - Esto es una práctica estándar: errores inesperados = 500
     *
     * ¿Por qué esta lógica?
     * - Las excepciones HTTP de NestJS ya tienen un código de estado asociado
     * - Los errores no controlados (bugs, errores de programación) deben ser 500
     * - Esto garantiza que siempre tengamos un código de estado válido para la respuesta
     */
    const status =
      exception instanceof HttpException
        ? exception.getStatus() // Obtiene el código HTTP de la excepción (400, 404, 500, etc.)
        : HttpStatus.INTERNAL_SERVER_ERROR; // 500 para errores no controlados

    /**
     * PASO 4: Extraer el mensaje de error
     *
     * Lógica:
     * 1. Si es una HttpException:
     *    - getResponse() puede devolver un string o un objeto
     *    - Ejemplo: BadRequestException('Mensaje') → 'Mensaje'
     *    - Ejemplo: BadRequestException({ message: 'Error', field: 'email' }) → objeto
     *
     * 2. Si NO es una HttpException:
     *    - Usamos un mensaje genérico por seguridad
     *    - No exponemos detalles internos del error al cliente
     *
     * ¿Por qué no exponer el mensaje real de errores no controlados?
     * - Seguridad: puede contener información sensible (paths, nombres de archivos, etc.)
     * - UX: mensajes técnicos confunden a los usuarios finales
     * - Solo en desarrollo mostramos más detalles (ver más abajo)
     */
    const message =
      exception instanceof HttpException
        ? exception.getResponse() // Puede ser string o objeto con detalles
        : 'Internal server error'; // Mensaje genérico para errores no controlados

    /**
     * PASO 5: Preparar información para logging (solo para desarrollo/debugging)
     *
     * errorMessage: Extrae el mensaje del error si es una instancia de Error.
     *               Si no es un Error (puede ser string, objeto, etc.), usa 'Unknown error'.
     *
     * errorStack: El stack trace completo del error.
     *             IMPORTANTE: Solo se incluye en desarrollo por seguridad:
     *             - En producción, el stack trace puede exponer:
     *               * Estructura de carpetas del servidor
     *               * Nombres de archivos y funciones internas
     *               * Información sobre el sistema operativo
     *               * Vulnerabilidades potenciales
     *
     * ¿Por qué solo en desarrollo?
     * - Stack traces son útiles para debugging durante desarrollo
     * - En producción, exponerlos es un riesgo de seguridad
     * - Los logs del servidor (console.error) ya tienen esta información
     */
    const errorMessage = exception instanceof Error ? exception.message : 'Unknown error';
    const errorStack =
      exception instanceof Error && process.env.NODE_ENV === 'development'
        ? exception.stack // Stack trace completo solo en desarrollo
        : undefined; // En producción, no incluimos el stack

    /**
     * PASO 6: Registrar el error en los logs del servidor
     *
     * console.error(): Escribe en la consola del servidor (no se envía al cliente).
     *
     * ¿Qué información registramos?
     * - Método HTTP (GET, POST, etc.) y URL: Para saber qué endpoint falló
     * - statusCode: Código HTTP de la respuesta
     * - message: Mensaje del error
     * - stack: Stack trace (solo en desarrollo)
     * - timestamp: Cuándo ocurrió el error (útil para debugging)
     *
     * ¿Por qué hacer logging?
     * - Los desarrolladores necesitan ver qué salió mal
     * - Útil para debugging y monitoreo en producción
     * - Permite rastrear patrones de errores
     * - El cliente NO ve estos logs, solo el servidor
     *
     * NOTA: No logueamos errores 404 comunes del navegador (favicon.ico, service-worker.js)
     * para reducir el ruido en los logs durante desarrollo.
     */
    // Ignorar errores 404 comunes del navegador para reducir ruido en logs
    const notFoundStatusCode = 404;
    const isCommon404 =
      status === notFoundStatusCode && (request.url === '/favicon.ico' || request.url === '/service-worker.js');

    if (!isCommon404) {
      console.error(`[${request.method}] ${request.url}`, {
        statusCode: status,
        message: errorMessage,
        stack: errorStack,
        timestamp: new Date().toISOString()
      });
    }

    /**
     * PASO 7: Construir la respuesta estructurada para el cliente
     *
     * Creamos un objeto con información útil pero segura:
     *
     * - statusCode: Código HTTP (400, 404, 500, etc.)
     * - timestamp: Cuándo ocurrió el error (formato ISO 8601)
     * - path: La URL que causó el error (útil para debugging del cliente)
     * - method: Método HTTP usado (GET, POST, etc.)
     * - message: Mensaje de error (puede ser string o extraído de objeto)
     *
     * ¿Por qué esta estructura?
     * - Consistente: Todas las respuestas de error tienen el mismo formato
     * - Informativa: El cliente sabe qué salió mal y dónde
     * - Segura: No expone información sensible (stack traces, paths internos, etc.)
     * - Estándar: Sigue convenciones REST API comunes
     *
     * Manejo del mensaje:
     * - Si message es string → lo usamos directamente
     * - Si message es objeto → intentamos extraer la propiedad 'message'
     * - Si no hay message → usamos 'Internal server error' como fallback
     *
     * Esto maneja casos como:
     * - throw new BadRequestException('Error simple') → message = 'Error simple'
     * - throw new BadRequestException({ message: 'Error', field: 'email' }) → message = 'Error'
     */
    // Extraer mensaje de forma segura para la respuesta al cliente
    let responseMessage: string;
    if (typeof message === 'string') {
      responseMessage = message;
    } else if (message && typeof message === 'object' && 'message' in message) {
      const messageObj = message as { message?: unknown };
      responseMessage = typeof messageObj.message === 'string' ? messageObj.message : 'Internal server error';
    } else {
      responseMessage = 'Internal server error';
    }

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(), // Formato: "2024-01-15T10:30:45.123Z"
      path: request.url, // Ejemplo: "/api/users/123"
      method: request.method, // Ejemplo: "GET", "POST", etc.
      message: responseMessage
    };

    /**
     * PASO 8: Enviar la respuesta HTTP al cliente
     *
     * response.status(status): Establece el código de estado HTTP en la respuesta.
     *                          Ejemplos: 400 (Bad Request), 404 (Not Found), 500 (Internal Error)
     *
     * .json(errorResponse): Serializa el objeto errorResponse a JSON y lo envía como cuerpo
     *                       de la respuesta HTTP. También establece el header Content-Type: application/json
     *
     * ¿Qué sucede aquí?
     * 1. Se establece el código de estado HTTP (ej: 500)
     * 2. Se serializa errorResponse a JSON
     * 3. Se envía la respuesta al cliente
     * 4. La conexión HTTP se cierra
     *
     * Ejemplo de respuesta que recibe el cliente:
     * {
     *   "statusCode": 500,
     *   "timestamp": "2024-01-15T10:30:45.123Z",
     *   "path": "/api/users/123",
     *   "method": "GET",
     *   "message": "Internal server error"
     * }
     *
     * ¿Por qué JSON?
     * - Es el formato estándar para APIs REST
     * - Fácil de parsear en el cliente (JavaScript, Python, etc.)
     * - Estructurado y consistente
     */
    response.status(status).json(errorResponse);
  }
}
