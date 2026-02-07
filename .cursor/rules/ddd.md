# Guía de Principios DDD para el Proyecto

> **📚 Documento Complementario**: Este documento define los **principios y reglas** de DDD. Para ver **templates de código, ejemplos detallados y guías paso a paso** de implementación, consulta: [`docs/crear-modulo-nestjs.md`](../crear-modulo-nestjs.md)

## Nota Clave
- Toda comunicación entre módulos únicamente mediante CQRS (Command Query Responsibility Segregation)
- Nombres de Agregados y Value Objects sin sufijos ni prefijos relacionados con la infraestructura
- Evitar "carpetitis": si hay menos de 5 elementos del mismo tipo, ubicarlos directamente en domain/ o application/

## Definición de Módulos
Un **módulo** dentro de un contexto representa una agrupación lógica de funcionalidades relacionadas con un agregado o subdominio específico. Cada módulo:
- Contiene su propia lógica de dominio, casos de uso y mecanismos de infraestructura
- Sigue la estructura estándar de DDD (domain, application, infrastructure)
- Representa una unidad funcional cohesiva dentro del contexto
- Mantiene sus propias responsabilidades y límites claros

### Comunicación entre Módulos
La comunicación entre módulos debe seguir estrictamente el patrón CQRS (Command Query Responsibility Segregation):
- **Comandos**: Para operaciones de escritura/mutación
  - Usar `Command` y `CommandHandler`
  - Implementar validación de entrada
  - Emitir eventos de dominio cuando corresponda
- **Consultas**: Para operaciones de lectura
  - Usar `Query` y `QueryHandler`
  - Optimizar para rendimiento
  - No modificar estado
- **Eventos**: Para comunicación asíncrona
  - Usar `CreateEventCommand` para persistir
  - Implementar handlers específicos
  - Mantener consistencia eventual

## 1. Estructura de Módulos

### 1.1 Organización de Contextos
- Cada contexto debe tener su propio directorio en `src/`
- Los nombres de los contextos deben ser descriptivos del dominio que representan
- Evitar contextos demasiado grandes o demasiado pequeños

### 1.2 Estructura Interna de Módulos
Cada módulo debe seguir la estructura:
```
src/[contexto]/
├── domain/
├── application/
└── infrastructure/
```

- **domain/**: Agregados, Value Objects, Eventos de Dominio, Repositorios (interfaces)
- **application/**: Casos de Uso, Comandos, Consultas, DTOs, Handlers
- **infrastructure/**: Implementaciones de Repositorios, Servicios externos, Controladores

### 1.3 Reglas de Organización de Carpetas
- **Evitar la "carpetitis"**: No crear subcarpetas innecesarias
  - Si hay menos de 5 elementos del mismo tipo, colocarlos directamente en `domain/`
  - Si hay menos de 5 eventos de dominio, colocarlos directamente en `domain/`
  - Si hay menos de 5 interfaces, colocarlas directamente en `domain/`
  - Crear subcarpetas solo cuando el número de archivos lo justifique (más de 5)
  - Mantener la estructura lo más plana posible

### 1.4 Organización de la Infraestructura
- **Evitar la "carpetitis" también en infraestructura**:
  - No crear subcarpetas innecesarias dentro de `infrastructure/`
  - Si hay menos de 5 elementos del mismo tipo (repositorios, schemas, etc.), deben ir directamente en la carpeta de la tecnología correspondiente
- **Agrupación por tecnología**:
  - Todos los archivos relacionados con una tecnología de persistencia deben estar juntos en una carpeta específica
  - En esa carpeta deben convivir el schema, el repositorio y cualquier otro archivo específico de esa tecnología
- **Estructura recomendada**:
  ```
  src/[contexto]/infrastructure/persistence/[tecnologia]/
    ├── [entidad].schema.ts
    ├── [entidad].[tecnologia].repository.ts
    └── ...otros archivos relacionados con la tecnología...
  ```
- **No crear subcarpetas para cada tipo de archivo**:
  - No crear una carpeta solo para schemas, otra para repos, etc.
  - Solo crear subcarpetas cuando haya más de 5 archivos del mismo tipo
- **Motivación**:
  - Facilita la navegación
  - Reduce la complejidad
  - Mantiene la estructura del proyecto clara y escalable
- **📚 Para ver ejemplos detallados y templates de schemas TypeORM, consulta**: `docs/crear-modulo-nestjs.md` (sección `infrastructure/persistence/typeorm/{entidad}.schema.ts`)

## 2. Capa de Dominio

### 2.1 Agregados
- Deben ser la unidad principal de consistencia
- **Base de los Agregados**:
  - Todos los agregados deben extender de `AggregateRoot`
  - `AggregateRoot` es responsable de:
    - Almacenar eventos de dominio internamente
    - Proporcionar `addDomainEvent()` para añadir eventos
    - Proporcionar `pullDomainEvents()` para recuperar y vaciar eventos
- **Manejo de Eventos en Agregados**:
  - Los métodos del agregado (ej: `create()`) emiten eventos usando `addDomainEvent()`
  - Los eventos solo se añaden desde dentro del propio agregado
  - Ejemplo: `this.addDomainEvent(new UsuarioCreadoEvent(...))`
  - Nunca se llama a `addDomainEvent()` desde fuera del agregado
- **Nombrado de Agregados**:
  - Usar nombres que reflejen el concepto de dominio
  - Evitar sufijos como "Model", "Entity", "Aggregate"
  - Ejemplo: `Usuario` en lugar de `UsuarioModel` o `UsuarioEntity`
- **Métodos del Agregado**:
  - Trabajar siempre con value objects
  - No aceptar parámetros primitivos
  - Devolver value objects (excepto en `toPrimitives()`)
  - Encapsular toda la lógica de negocio
  - **Getters**:
    - Deben devolver siempre Value Objects
    - No duplicar getters con sufijos VO
    - No crear getters que devuelvan valores primitivos
    - Ejemplo incorrecto: `get emailVO()` y `get email()`
    - Ejemplo correcto: `get email(): Email`
- Definir claramente sus límites y responsabilidades
- Implementar invariantes del dominio

### 2.2 Proyecciones
- **Definición y Propósito**:
  - Una proyección es una vista específica de un agregado para un contexto particular
  - Debe mantener solo los datos y comportamientos relevantes para su contexto
  - No debe contener lógica de negocio que pertenezca al agregado raíz
  - Debe mantenerse sincronizada con su agregado raíz a través de eventos
  - Ejemplo: `UsuarioWebApp` es una proyección de `Usuario` para el contexto web

- **Nombrado y Estructura**:
  - Usar sufijos descriptivos del contexto (ej: `UsuarioWebApp`, `UsuarioMobile`)
  - Mantener la misma identidad que el agregado raíz (usar tipo alias para el ID)
  - Organizar en el mismo patrón de carpetas que los agregados
  - Documentar la relación con el agregado raíz
  - Ejemplo de estructura:
    ```
    src/contexts/webapp/usuarios/domain/
    ├── usuario-webapp.ts
    ├── value-objects/
    │   └── usuario-webapp-id.value-object.ts
    └── events/
        └── usuario-webapp-actualizado.event.ts
    ```

- **Sincronización y Eventos**:
  - Implementar subscribers para eventos relevantes del agregado raíz
  - Mantener la consistencia eventual a través de eventos
  - Los eventos deben contener solo los datos necesarios para la sincronización
  - Documentar el flujo de eventos entre agregado y proyecciones
  - Ejemplo de subscriber:
    ```typescript
    @EventSubscriber('usuario.actualizado')
    export class ActualizarUsuarioWebAppOnUsuarioActualizado implements DomainEventSubscriber<UsuarioActualizadoEvent> {
      async handle(event: UsuarioActualizadoEvent): Promise<void> {
        // Lógica de actualización de la proyección
      }
    }
    ```

- **Value Objects en Proyecciones**:
  - Reutilizar Value Objects del agregado raíz cuando sea posible
  - Crear Value Objects específicos solo cuando el contexto lo requiera
  - Mantener la consistencia en la validación de datos
  - Documentar las diferencias en los Value Objects entre contextos
  - Ejemplo de ID compartido:
    ```typescript
    // En usuario-webapp-id.value-object.ts
    import { UsuarioId } from '@webapp/usuarios/domain/value-objects/usuario-id.value-object';
    export type UsuarioWebAppId = UsuarioId;
    ```

- **Responsabilidades**:
  - Mantener estado específico del contexto
  - Implementar comportamientos específicos del contexto
  - No modificar datos que pertenezcan al agregado raíz
  - Proporcionar métodos de consulta adaptados al contexto
  - Ejemplo de responsabilidad específica:
    ```typescript
    class UsuarioWebApp {
      // Estado específico de webapp
      private _preferencias: PreferenciasUsuarioWebApp;
      private _configuracionDashboard: ConfiguracionDashboard;

      // Comportamientos específicos
      actualizarPreferencias(nuevasPreferencias: PreferenciasUsuarioWebApp): void {
        this._preferencias = nuevasPreferencias;
        this.addDomainEvent(new PreferenciasUsuarioActualizadas(this.id, nuevasPreferencias));
      }
    }
    ```

- **Persistencia**:
  - Mantener repositorios separados para cada proyección
  - Implementar mecanismos de sincronización adecuados
  - Considerar requisitos de rendimiento específicos
  - Documentar estrategias de actualización y caché
  - Ejemplo de repositorio:
    ```typescript
    export interface UsuarioWebAppRepository {
      findById(id: UsuarioWebAppId): Promise<UsuarioWebApp>;
      save(usuario: UsuarioWebApp): Promise<void>;
      updatePreferencias(id: UsuarioWebAppId, preferencias: PreferenciasUsuarioWebApp): Promise<void>;
    }
    ```

- **Buenas Prácticas**:
  - Evitar dependencias circulares entre agregado y proyecciones
  - Mantener la proyección lo más simple posible
  - Implementar solo los métodos necesarios para el contexto
  - Documentar decisiones de diseño y trade-offs
  - Ejemplo de documentación:
    ```typescript
    /**
     * Proyección de Usuario para el contexto webapp
     * Mantiene preferencias y configuración específicas de la interfaz web
     * Se sincroniza con el agregado Usuario a través de eventos
     */
    export class UsuarioWebApp extends AggregateRoot {
      // ...
    }
    ```

### 2.3 Value Objects
- Deben ser inmutables
- Encapsular reglas de validación
- Implementar `equals()` para comparación
- **Métodos de Creación**:
  - Usar `fromString()` para crear desde strings
  - Usar `create()` para crear desde tipos específicos
  - Usar `crear()` para Value Objects en español
  - Mantener consistencia en los nombres de los métodos
  - Documentar los métodos de creación disponibles
- **Validación**:
  - Toda validación debe estar en el Value Object
  - Nunca validar en casos de uso o servicios
  - Lanzar errores descriptivos
  - Validar en el constructor
- **Nombrado de Value Objects**:
  - Usar nombres que reflejen el concepto de dominio
  - Evitar sufijos como "ValueObject", "VO"
  - Ejemplo: `Email` en lugar de `EmailValueObject` o `EmailVO`
- **Implementación**:
  - Extender del ValueObject base del proyecto cuando sea necesario
  - Implementar método `value()` que devuelva el valor primitivo
  - Solo omitir `value()` cuando esté justificado por el contexto
  - Usar el ValueObject base para funcionalidades comunes (persistencia, etc.)

### 2.3 Eventos de Dominio
- **Comunicación entre Agregados**:
  - Eventos inmutables
  - Nombre en pasado
  - Contener toda la información relevante
  - **Nombrado de Eventos**:
    - Nombre de la clase: `[Acción][Agregado]` (ej: `UsuarioCreado`, `EstadoVehiculoActualizado`)
    - Nombre interno del evento: `context.module.agregado.accion` (ej: `webapp.usuarios.usuario.creado`)
  - Ejemplo:
    ```typescript
    class VehiculoCreado extends DomainEvent {
      constructor(
        public readonly aggregateId: string,
        public readonly body: {
          matricula: string;
          estado: {
            cargado: boolean;
            limpio: boolean;
            verificado: boolean;
          };
        }
      ) {
        super('webapp.vehiculos.vehiculo.creado', aggregateId);
      }
    }
    ```

### 2.4 Repositorios
- Definir interfaces en la capa de dominio
- Expresar necesidades del negocio, no detalles técnicos
- No exponer detalles de implementación
- Mantener la persistencia de eventos
- **Principio de mínimos métodos necesarios**:
  - Incluir solo los métodos que serán usados por los casos de uso
  - No anticipar métodos "por si acaso"
  - Añadir métodos solo cuando sean requeridos por algún caso de uso
  - Mantener las interfaces simples y enfocadas
  - Ejemplo: Si solo se necesita `save()` y `findById()`, no añadir `findAll()` hasta que sea necesario
- **📚 Para ver ejemplos detallados y templates de interfaces de repositorios, consulta**: `docs/crear-modulo-nestjs.md` (sección `domain/{entidad}.repository.ts`)

### 2.5 Consistencia de Agregados
- **Value Objects Requeridos**:
  - Documentar todos los Value Objects necesarios para cada agregado
  - Mantener una lista de Value Objects por agregado
  - Verificar que todos los Value Objects existan antes de implementar
  - No usar Value Objects que no estén definidos
- **Relaciones entre Agregados y Value Objects**:
  - Cada agregado debe tener sus Value Objects definidos
  - Los Value Objects deben estar en el mismo contexto que el agregado
  - No compartir Value Objects entre contextos sin justificación
  - Documentar las dependencias entre agregados y Value Objects

### 2.6 Manejo de IDs en Proyecciones
- **Consistencia de Identidad**:
  - Las proyecciones de un agregado deben mantener la misma identidad que su agregado raíz
  - Usar tipos alias para los IDs de proyecciones (ej: `type UsuarioWebAppId = UsuarioId`)
  - Evitar crear Value Objects separados para IDs de proyecciones
  - Mantener la trazabilidad entre el agregado raíz y sus proyecciones
- **Implementación**:
  - Definir el tipo alias en el mismo contexto que la proyección
  - Usar el mismo Value Object de ID del agregado raíz
  - No implementar lógica adicional en los IDs de proyecciones
  - Documentar la relación entre los IDs en el código

### 2.7 Métodos de Creación
- **Convenciones de Nombrado**:
  - `fromString()`: para crear desde strings
  - `create()`: para crear desde tipos específicos
  - `crear()`: para Value Objects en español
  - `fromPrimitives()`: para crear desde objetos planos
  - Mantener consistencia en el nombrado
- **Validación en Creación**:
  - Validar en el método de creación, no en el constructor
  - Lanzar errores descriptivos
  - Documentar las validaciones
  - No asumir que los datos son válidos

## 3. Capa de Aplicación

### 3.1 Patrón de DTOs

El proyecto utiliza tres tipos de DTOs para mantener la separación de responsabilidades:

#### 3.1.1 DTOs de Infraestructura (`infrastructure/dtos/`)
- **Propósito**: Validación de entrada HTTP en los controladores
- **Ubicación**: `src/[contexto]/[modulo]/infrastructure/dtos/`
- **Características**:
  - Contienen decoradores de validación de `class-validator` (`@IsString()`, `@IsEmail()`, `@IsUUID()`, etc.)
  - Son validados automáticamente por `ValidationPipe` de NestJS
  - Pueden contener decoradores de Swagger para documentación API (`@ApiProperty()`)
  - Ejemplo: `UserPostDto`, `UserPutDto`
- **Uso**: Solo en controladores para recibir y validar datos HTTP

#### 3.1.2 DTOs de Request (`application/[accion]/[accion]-[entidad].request.ts`)
- **Propósito**: Encapsular datos primitivos que se pasan del controlador al Command
- **Ubicación**: `src/[contexto]/[modulo]/application/[accion]/`
- **Características**:
  - Son interfaces TypeScript simples (no clases)
  - Contienen solo tipos primitivos (string, number, boolean, etc.)
  - No contienen decoradores de validación (ya validados por DTOs de infraestructura)
  - Encapsulan los datos en un objeto `request` dentro del Command
  - Ejemplo: `UserPostRequest`, `UserPutRequest`
- **Uso**: En Commands para encapsular los datos primitivos que vienen del controlador

#### 3.1.3 DTOs de Response (`application/[accion]/[accion]-[entidad].response.ts`)
- **Propósito**: Estructurar los datos que se devuelven al cliente desde las Queries
- **Ubicación**: `src/[contexto]/[modulo]/application/[accion]/`
- **Características**:
  - Pueden ser interfaces o clases TypeScript
  - Contienen los datos estructurados que se devolverán al cliente
  - Pueden contener decoradores de Swagger para documentación API
  - Nombrar siguiendo el patrón `[NombreQuery]Response`
  - Ejemplo: `GetUserResponse`, `ListUsersResponse`
- **Uso**: En Query Handlers para devolver datos estructurados al controlador

#### 3.1.4 Flujo de DTOs

**Para Commands (Escritura)**:
```
HTTP Request → DTO Infraestructura (validación) → Request DTO (primitivos) → Command → Handler → Value Objects → Caso de Uso
```

**Para Queries (Lectura)**:
```
HTTP Request → Query (parámetros primitivos) → Handler → Caso de Uso/Repositorio → Response DTO → HTTP Response
```

### 3.2 Casos de Uso
- Organizar por operaciones de negocio
- **Nombrado de Casos de Uso**:
  - Usar nombres que reflejen la acción del negocio
  - Evitar sufijos como "UseCase", "Service"
  - Ejemplo: `CreateUsuario` en lugar de `CreateUsuarioUseCase`
- **Reglas de Uso**:
  - Nunca ser llamados directamente desde fuera del módulo
  - Siempre ser invocados a través de comandos o queries (CQRS)
  - Trabajar exclusivamente con value objects
  - No aceptar parámetros primitivos directamente
- **Manejo de Eventos**:
  - Recuperar eventos del agregado usando `pullDomainEvents()`
  - Enviar eventos al eventemitter correspondiente
  - Asegurar que todos los eventos sean procesados
  - Mantener el orden de los eventos
- **Flujo interno**:
  - Un handler de comando o consulta recibe parámetros nativos
  - Transforma parámetros nativos a Value Objects y llama al caso de uso
  - El caso de uso ejecuta la lógica de dominio y obtiene el aggregateRoot modificado
  - Llama a aggregateRoot.pullDomainEvents() para recuperar y vaciar eventos
  - Por cada evento recuperado, envía al EventEmitter o ejecuta un CreateEventCommand

### 3.2 Comandos y Consultas (CQRS)
- Separar operaciones de lectura y escritura
- **Patrón de DTOs**:
  - **DTOs de Infraestructura** (`infrastructure/dtos/`): Se usan en los controladores para validación de entrada HTTP
    - Ejemplo: `UserPostDto`, `UserPutDto`
    - Contienen decoradores de validación (`@IsString()`, `@IsEmail()`, etc.)
    - Son validados automáticamente por `ValidationPipe` de NestJS
  - **DTOs de Request** (`application/[accion]/[accion]-[entidad].request.ts`): Se usan en los Commands para encapsular datos primitivos
    - Ejemplo: `UserPostRequest`, `UserPutRequest`
    - Contienen solo primitivos (string, number, boolean, etc.)
    - Encapsulan los datos que vienen del controlador
    - El Command recibe un objeto `request` con estos primitivos
  - **DTOs de Response** (`application/[accion]/[accion]-[entidad].response.ts`): Se usan en las Queries para devolver datos estructurados
    - Ejemplo: `GetUserResponse`, `ListUsersResponse`
    - Contienen los datos que se devolverán al cliente
    - Nombrar siguiendo el patrón `[NombreQuery]Response`
- **Responsabilidades de Comandos**:
  - **Recibir un objeto `request` con datos primitivos** (no DTOs de infraestructura ni Value Objects)
  - **✅ CORRECTO**: `new UserPostCommand({ id: string, name: string, email: string })`
  - **❌ INCORRECTO**: `new UserPostCommand(id: string, name: string, email: string)` (parámetros directos)
  - **❌ INCORRECTO**: `new UserPostCommand(dto: UserPostDto)` (DTO de infraestructura)
  - El Handler transforma los primitivos del `request` a Value Objects
  - Validar entrada de datos (validación de formato ya realizada por DTOs de infraestructura)
  - Invocar el caso de uso correspondiente
- **Responsabilidades de Queries**:
  - Recibir parámetros primitivos o un objeto `request` con primitivos
  - Devolver siempre un DTO de Response específico para cada query
  - Por defecto, crear DTOs específicos para cada query
  - Se permite reutilizar DTOs cuando sea eficiente o esté justificado por el contexto
  - Ejemplo: `GetUserQuery` debe devolver un `GetUserResponse`
- **Nombrado**:
  - Comandos: `Create[Agregado]Command` o `[Acción][Agregado]Command`
  - Queries: `Get[Agregado]Query` o `[Entidad]Query`
  - Handlers: `Create[Agregado]CommandHandler`, `Get[Agregado]QueryHandler`
- **Inicialización de módulo**:
  - Definir caso de uso
  - Crear Command/Query que invoque internamente ese caso
  - Registrar handler

### 3.3 Flujo de Datos
1. **Entrada (Commands)**:
   - Controller recibe DTO de infraestructura (ej: `UserPostDto`) - validado automáticamente por `ValidationPipe`
   - Controller extrae primitivos del DTO y crea un objeto Request (ej: `UserPostRequest`)
   - Controller crea Command con el objeto Request: `new UserPostCommand(request)`
   - Handler recibe Command con el objeto Request (contiene primitivos)
   - Handler extrae primitivos del Request y los transforma a Value Objects
   - Handler pasa Value Objects al caso de uso
2. **Procesamiento**:
   - Caso de uso trabaja exclusivamente con Value Objects
   - Invoca métodos del agregado
3. **Salida (Commands)**:
   - Caso de uso no devuelve datos (void) o devuelve el agregado modificado
   - Agregado devuelve Value Objects a través de getters
   - Solo `toPrimitives()` devuelve datos primitivos
4. **Salida (Queries)**:
   - Query Handler recibe Query con parámetros primitivos
   - Query Handler invoca caso de uso o repositorio
   - Query Handler transforma resultados a DTO de Response
   - Controller devuelve DTO de Response al cliente

## 4. Capa de Infraestructura

### 4.1 Repositorios
- Implementar interfaces del dominio
- Manejar traducción entre objetos de dominio y persistencia
- Usar `DataSource` directamente con TypeORM
- Evitar dependencias circulares
- **📚 Para ver ejemplos detallados y templates de implementación de repositorios TypeORM, consulta**: `docs/crear-modulo-nestjs.md` (sección `infrastructure/persistence/typeorm-{entidad}.repository.ts`)

### 4.2 Controladores
- Implementar endpoints REST
- **Usar DTOs de Infraestructura para validación** (validación automática con `ValidationPipe` de NestJS)
- **Crear DTOs de Request** antes de crear Commands/Queries
- **Ejemplo correcto (Command)**:
  ```typescript
  async create(@Body() dto: UserPostDto): Promise<void> {
    // Crear Request con primitivos del DTO validado
    const request: UserPostRequest = {
      id: dto.id,
      name: dto.name,
      email: dto.email
    };
    await this.commandBus.execute(new UserPostCommand(request));
  }
  ```
- **Ejemplo correcto (Query)**:
  ```typescript
  async findById(@Param('id') id: string): Promise<GetUserResponse> {
    const query = new GetUserQuery(id);
    return await this.queryBus.execute(query);
  }
  ```
- **❌ INCORRECTO**: Pasar el DTO de infraestructura directamente al Command
  ```typescript
  // ❌ NO hacer esto
  await this.commandBus.execute(new UserPostCommand(dto));
  ```
- **❌ INCORRECTO**: Pasar parámetros primitivos directamente al Command
  ```typescript
  // ❌ NO hacer esto
  await this.commandBus.execute(new UserPostCommand(dto.id, dto.name, dto.email));
  ```
- Documentar con Swagger
- Manejar errores apropiadamente
- **Solo enviar Commands o Queries** desde los endpoints

### 4.3 Servicios
- Implementar en el nivel raíz de Infrastructure
- Integrar con repositorios
- Usar frameworks apropiados
- Inyectar interfaces con `@Inject()`

## 5. Inyección de Dependencias

### 5.1 Interfaces
- Usar tokens string para interfaces
- Mantener nombres consistentes
- Crear archivo de constantes para tokens
- Usar `@Inject()` con el token correspondiente

### 5.2 Implementaciones
- Registrar en el módulo usando `provide`
- Usar `useClass` para implementaciones concretas
- Evitar dependencias circulares
- Mantener la configuración en el módulo

## 5.3 Desacoplamiento del Framework

### Principio General
- **El dominio debe ser completamente independiente del framework** (NestJS)
- **La aplicación puede acoplarse al framework** para funcionalidades como CQRS
- **La infraestructura debe acoplarse al framework** para integraciones técnicas

### Reglas por Capa

#### Capa de Dominio (`domain/`)
- **❌ PROHIBIDO**: Importar cualquier cosa de `@nestjs/*`
- **✅ PERMITIDO**: 
  - Importar de `@shared/domain/*` (AggregateRoot, DomainEvent, etc.)
  - Importar de otros contextos del dominio
  - Librerías puras de TypeScript/JavaScript
- **Ejemplo incorrecto**:
  ```typescript
  // ❌ INCORRECTO - Acopla el dominio a NestJS
  import { AggregateRoot } from '@nestjs/cqrs';
  ```
- **Ejemplo correcto**:
  ```typescript
  // ✅ CORRECTO - Usa la implementación compartida
  import { AggregateRoot } from '@shared/domain/aggregate-root';
  ```

#### Capa de Aplicación (`application/`)
- **✅ PERMITIDO**: 
  - Decoradores de NestJS: `@Injectable()`, `@Inject()`
  - CQRS de NestJS: `CommandBus`, `QueryBus`, `CommandHandler`, `QueryHandler`
  - Excepciones de NestJS: `NotFoundException`, `ConflictException`, etc.
- **❌ EVITAR**: 
  - Decoradores de infraestructura: `@Controller()`, `@Module()`
  - Módulos específicos: `TypeOrmModule`, `HttpModule`, etc.
- **Ejemplo correcto**:
  ```typescript
  // ✅ CORRECTO - Aceptable en aplicación
  import { Injectable, Inject } from '@nestjs/common';
  import { CommandBus, CommandHandler } from '@nestjs/cqrs';
  
  @Injectable()
  export class CrearEmpresa {
    constructor(
      @Inject('EmpresaRepository') private readonly repository: EmpresaRepository,
      private readonly commandBus: CommandBus
    ) {}
  }
  ```

#### Capa de Infraestructura (`infrastructure/`)
- **✅ PERMITIDO**: 
  - Todos los decoradores de NestJS necesarios
  - Módulos de NestJS: `@Module()`, `TypeOrmModule`, `CqrsModule`
  - Decoradores de controladores: `@Controller()`, `@Get()`, `@Post()`, etc.
  - Decoradores de Swagger: `@ApiOperation()`, `@ApiResponse()`, etc.
- **Ejemplo correcto**:
  ```typescript
  // ✅ CORRECTO - Infraestructura puede acoplarse completamente
  import { Controller, Post, Body } from '@nestjs/common';
  import { ApiOperation, ApiResponse } from '@nestjs/swagger';
  
  @Controller('empresas')
  export class CrearEmpresaController {
    // ...
  }
  ```

### Módulo Principal (`{modulo}.module.ts`)
- **✅ PERMITIDO**: 
  - Todos los decoradores y módulos de NestJS
  - Configuración de providers, controllers, imports, exports
- **Responsabilidades**:
  - Registrar todos los providers (repositorios, servicios, handlers)
  - Configurar imports de otros módulos
  - Exportar interfaces para uso en otros módulos
  - Configurar TypeORM schemas si es necesario

### Excepciones y Casos Especiales

#### AggregateRoot
- **Siempre usar**: `@shared/domain/aggregate-root`
- **Nunca usar**: `@nestjs/cqrs` (aunque NestJS lo proporcione)
- **Razón**: El dominio debe ser independiente del framework

#### Eventos de Dominio
- **Siempre usar**: `@shared/domain/events/domain-event`
- **Nunca usar**: Eventos de NestJS para eventos de dominio
- **Razón**: Los eventos de dominio son parte del modelo de negocio, no del framework

#### Repositorios
- **Interfaces**: En `domain/` sin dependencias de NestJS
- **Implementaciones**: En `infrastructure/` pueden usar `@Injectable()` y `DataSource` de TypeORM

### Verificación del Desacoplamiento

Para verificar que el dominio está desacoplado:
1. **Buscar imports de NestJS en `domain/`**:
   ```bash
   # No debería encontrar imports de @nestjs/*
   grep -r "@nestjs" src/contexts/*/domain/
   ```
2. **Verificar que AggregateRoot viene de `@shared`**:
   ```bash
   # Debe encontrar solo imports de @shared/domain/aggregate-root
   grep -r "AggregateRoot" src/contexts/*/domain/
   ```

### Beneficios del Desacoplamiento

1. **Testabilidad**: El dominio puede probarse sin NestJS
2. **Portabilidad**: El dominio puede usarse en otros frameworks
3. **Mantenibilidad**: Cambios en NestJS no afectan el dominio
4. **Claridad**: Separación clara entre lógica de negocio y framework

### Resumen por Capa

| Capa | Puede importar de NestJS | Ejemplos |
|------|-------------------------|----------|
| **Domain** | ❌ No | Nada de `@nestjs/*` |
| **Application** | ✅ Sí (limitado) | `@Injectable`, `@Inject`, `CommandBus`, `QueryBus` |
| **Infrastructure** | ✅ Sí (completo) | Todo lo necesario: `@Controller`, `@Module`, `TypeOrmModule` |
| **Module** | ✅ Sí (completo) | Todo lo necesario para configuración |

## 6. Manejo de Eventos

### 6.1 Publicación
- La publicación de eventos se realiza desde el caso de uso tras pullDomainEvents()
- Usar `CreateEventCommand` para persistir eventos
- Obtener eventos del agregado con `pullDomainEvents()`
- Persistir todos los eventos emitidos
- Mantener el orden de los eventos

### 6.2 Consumo
- **Organización de Subscribers**:
  - Los subscribers deben estar ubicados en `application/[accion]/events/`
  - Ejemplo: `application/crear-usuario/events/crear-usuario-webapp-on-usuario-created.subscriber.ts`
  - El nombre del archivo debe seguir el patrón: `[accion]-[entidad]-on-[evento].subscriber.ts`
  - El nombre de la clase debe seguir el patrón: `[Accion][Entidad]On[Evento]`
- **Decorador @EventSubscriber**:
  - Usar el decorador `@EventSubscriber('nombre.evento')` para registrar el evento que escucha
  - El decorador debe estar importado de `@shared/infrastructure/events/event-subscriber.decorator`
  - El nombre del evento debe coincidir con el definido en el evento de dominio
- **Implementación del Subscriber**:
  - Implementar la interfaz `DomainEventSubscriber<T>`
  - Definir el método `subscribedTo()` que retorna el array de eventos que escucha
  - Implementar el método `handle(event: T)` con la lógica de negocio
  - Usar inyección de dependencias para acceder a repositorios y servicios necesarios
- **Registro en el Módulo**:
  - Los subscribers deben ser registrados como providers en el módulo
  - El módulo debe implementar `OnModuleInit` para registrar los subscribers en el event bus
  - Usar `DiscoveryService` para encontrar y registrar automáticamente los subscribers decorados

## 7. Pruebas

### 7.1 Unitarias
- Mockear dependencias externas
- Probar lógica de dominio
- Verificar traducción de objetos
- Mockear CommandBus para eventos
- **Estructura de tests:**  
  - Por cada nuevo caso de uso, comando, query, handler, servicio de dominio o repositorio, se debe crear un archivo de test unitario (`.spec.ts`) en la misma carpeta que el archivo original.
  - El archivo de test debe cubrir los escenarios principales: éxito, error, validaciones y eventos.
  - Los tests de controladores pueden ubicarse junto al controlador o en una carpeta `__tests__` si hay muchos.

### 7.2 Integración
- Usar bases de datos de prueba
- Probar operaciones reales
- Verificar persistencia de eventos
- Mantener datos de prueba limpios

### 7.3 Organización de Mocks
- **Todos los mocks de servicios, repositorios, buses, etc. deben ubicarse en la carpeta `shared` del proyecto.**
- La estructura de carpetas dentro de `shared` debe emular exactamente la estructura de carpetas del archivo mockeado.
  - Ejemplo: Si mockeas `src/contexts/webapp/usuarios/domain/usuario.repository.ts`, el mock debe estar en `src/shared/contexts/webapp/usuarios/domain/usuario.repository.mock.ts`.
  - Si mockeas un servicio de dominio en `src/contexts/webapp/usuarios/domain/services/mi-servicio.ts`, el mock irá en `src/shared/contexts/webapp/usuarios/domain/services/mi-servicio.mock.ts`.
- Los archivos de mock deben tener el sufijo `.mock.ts`.
- Los tests deben importar los mocks desde la carpeta `shared` correspondiente.
- Si el mock es genérico y se reutiliza en varios tests, debe documentarse y mantenerse en la carpeta `shared`.

### 7.4 Ejemplo de estructura de tests y mocks

```
src/
  contexts/
    webapp/
      usuarios/
        application/
          use-case/
            crear-usuario.use-case.ts
            crear-usuario.use-case.spec.ts
        domain/
          usuario.repository.ts
  shared/
    contexts/
      webapp/
        usuarios/
          domain/
            usuario.repository.mock.ts
```

### 7.5 Convenciones al crear nuevos casos de uso, comandos, queries, handlers, etc.
- Siempre que se cree un nuevo archivo de caso de uso, comando, query, handler, servicio de dominio o repositorio:
  1. Crear el archivo de test unitario correspondiente (`.spec.ts`) en la misma carpeta.
  2. Si el archivo depende de servicios, repositorios u otros elementos externos, crear el mock en la carpeta `shared` siguiendo la estructura descrita.
  3. Los tests deben usar los mocks de `shared` para aislar la lógica probada.
  4. Documentar en el test qué dependencias están mockeadas y por qué.

### 7.6 Resumen de buenas prácticas para tests
- Tests unitarios junto al archivo original.
- Mocks en `shared`, replicando la estructura.
- Cobertura de escenarios de éxito y error.
- Mantener los tests y mocks actualizados con los cambios en la lógica de negocio.

### 7.7 Ejemplo Clarificador

Supongamos que tienes un caso de uso `CrearUsuarioUseCase` en `src/contexts/webapp/usuarios/application/use-case/crear-usuario.use-case.ts` que depende de un repositorio `UsuarioRepository` ubicado en `src/contexts/webapp/usuarios/domain/usuario.repository.ts`.

#### Estructura de archivos

```
src/
  contexts/
    webapp/
      usuarios/
        application/
          use-case/
            crear-usuario.use-case.ts
            crear-usuario.use-case.spec.ts
        domain/
          usuario.repository.ts
  shared/
    contexts/
      webapp/
        usuarios/
          domain/
            usuario.repository.mock.ts
```

#### Ejemplo de mock del repositorio

```typescript
// src/shared/contexts/webapp/usuarios/domain/usuario.repository.mock.ts
import { UsuarioRepository } from '../../../../contexts/webapp/usuarios/domain/usuario.repository';

export class UsuarioRepositoryMock implements UsuarioRepository {
  private usuarios: any[] = [];

  async findById(id: string): Promise<any> {
    return this.usuarios.find(u => u.id === id);
  }

  async save(usuario: any): Promise<any> {
    this.usuarios.push(usuario);
    return usuario;
  }
}
```

#### Ejemplo de test del caso de uso

```typescript
// src/contexts/webapp/usuarios/application/use-case/crear-usuario.use-case.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { CrearUsuarioUseCase } from './crear-usuario.use-case';
import { UsuarioRepositoryMock } from '../../../../shared/contexts/webapp/usuarios/domain/usuario.repository.mock';

describe('CrearUsuarioUseCase', () => {
  let useCase: CrearUsuarioUseCase;
  let mockUsuarioRepository: UsuarioRepositoryMock;

  beforeEach(async () => {
    mockUsuarioRepository = new UsuarioRepositoryMock();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CrearUsuarioUseCase,
        { provide: 'UsuarioRepository', useValue: mockUsuarioRepository },
      ],
    }).compile();

    useCase = module.get<CrearUsuarioUseCase>(CrearUsuarioUseCase);
  });

  it('debería crear un usuario correctamente', async () => {
    const usuario = await useCase.execute({ nombre: 'Juan', email: 'juan@example.com' });
    expect(usuario.nombre).toBe('Juan');
    expect(usuario.email).toBe('juan@example.com');
  });

  it('debería lanzar error si el email ya existe', async () => {
    await useCase.execute({ nombre: 'Juan', email: 'juan@example.com' });
    await expect(useCase.execute({ nombre: 'Pedro', email: 'juan@example.com' }))
      .rejects
      .toThrow('Email ya existe');
  });
});
```

Este ejemplo muestra cómo organizar los tests y mocks siguiendo las convenciones establecidas, asegurando que la lógica de negocio se pruebe de manera aislada y eficiente.

## 8. Mejores Prácticas

### 8.1 Código
- Usar lenguaje ubicuo
- Mantener la encapsulación
- Separar responsabilidades
- Documentar decisiones importantes

### 8.2 Organización
- Seguir la estructura de carpetas establecida
- Mantener consistencia en nombres
- Usar convenciones de nombrado establecidas
- Documentar cambios significativos

### 8.3 Seguridad
- Validar entrada en todos los niveles
- Implementar controles de acceso
- Manejar errores apropiadamente
- Mantener logs de seguridad

### 8.4 Documentación Swagger
- **Decoradores de Autenticación**:
  - Usar `@ApiBearerAuth()` para indicar que se requiere autenticación
  - Usar `@UseGuards(JwtAuthGuard)` para proteger los endpoints
  - Documentar todos los códigos de respuesta de autenticación (401, 403)

- **Documentación de Endpoints**:
  - Usar `@ApiOperation` con summary y description detallados
  - Documentar todos los parámetros con `@ApiParam` y `@ApiQuery`
  - Incluir ejemplos para parámetros UUID y otros tipos complejos
  - Usar `@ApiBody` para documentar los cuerpos de solicitud

- **Documentación de Respuestas**:
  - Documentar todos los códigos de respuesta posibles (200, 201, 400, 401, 403, 404, 409)
  - Proporcionar descripciones claras de cada respuesta
  - Especificar los tipos de respuesta usando `type` en `@ApiResponse`
  - Incluir ejemplos de respuestas cuando sea relevante

- **Validación y Tipos**:
  - Usar `ParseUUIDPipe` para validar IDs
  - Mantener la validación de DTOs con `ValidationPipe`
  - Asegurar que todos los DTOs tengan decoradores de validación
  - Usar tipos genéricos apropiados para respuestas paginadas

- **Estructura de Respuestas**:
  - Usar `ApiResponseDto<T>` para respuestas individuales
  - Usar `PaginatedResponseDto<T>` para respuestas paginadas
  - Incluir metadatos relevantes en las respuestas
  - Proporcionar enlaces HATEOAS cuando sea apropiado

- **Convenciones de Nombrado**:
  - Usar nombres descriptivos para los endpoints
  - Mantener consistencia en el formato de las respuestas
  - Usar nombres en español para la documentación
  - Seguir las convenciones de REST para los nombres de endpoints

- **Ejemplo de Documentación Completa**:
```typescript
@ApiOperation({ 
  summary: 'Crear recurso',
  description: 'Descripción detallada de la operación'
})
@ApiBody({ 
  type: CrearRecursoDto,
  description: 'Datos del recurso a crear'
})
@ApiResponse({ 
  status: 201, 
  description: 'Recurso creado exitosamente',
  type: ApiResponseDto<RecursoResponseDto>
})
@ApiResponse({ 
  status: 400, 
  description: 'Datos inválidos'
})
@ApiResponse({ 
  status: 401, 
  description: 'No autorizado'
})
@ApiResponse({ 
  status: 403, 
  description: 'No tiene permisos'
})
@ApiResponse({ 
  status: 409, 
  description: 'Conflicto con recurso existente'
})
```

## 9. Convenciones de Nombrado

### 9.1 Archivos
- Usar PascalCase para clases
- Usar kebab-case para carpetas
- Usar sufijos descriptivos (Repository, Service, etc.)
- Mantener consistencia en extensiones

### 9.2 Clases
- Agregados: nombre puro del dominio (sin Model/Entity)
- Value Objects: nombre descriptivo (sin ValueObject)
- Casos de Uso: sin sufijos (CreateUsuario)
- Commands: [Verbo][Agregado]Command
- Queries: [Entidad]Query
- Handlers: @CommandHandler, @QueryHandler
- Evitar abreviaciones innecesarias

## 10. Consideraciones Técnicas

### 10.1 TypeORM
- Usar `DataSource` directamente
- Evitar `@InjectRepository`
- Implementar traducción de objetos
- Manejar conexiones apropiadamente

### 10.2 NestJS
- Seguir patrones de inyección
- Usar decoradores apropiadamente
- Mantener módulos organizados
- Documentar configuraciones
- **📚 Para reglas detalladas sobre desacoplamiento del framework, consulta**: Sección 5.3 "Desacoplamiento del Framework"

### 10.3 DDD
- Mantener límites de contexto claros
- Implementar agregados cohesivos
- Usar value objects apropiadamente
- Seguir principios de diseño de dominio

## Resumen
- Comunicación siempre por CQRS
- Agregados, VO y Casos de Uso con nombres puros
- VO extienden SharedValueObject, implementan value(), son usados internamente
- Casos de uso llaman a pullDomainEvents(), envían eventos
- Commands/Queries reciben parámetros nativos, convierten a VO
- Evitar carpetitis para un diseño limpio y mantenible

# Reglas DDD

## 1. Bounded Contexts
- **Definición Clara de Límites**:
  - Cada contexto debe tener un propósito específico y bien definido
  - Los conceptos pueden tener diferentes significados en diferentes contextos
  - Ejemplo:
    ```typescript
    // Contexto de Gestión de Flota
    class Vehiculo {
      private _estado: EstadoVehiculo;
      private _mantenimiento: Mantenimiento;
    }

    // Contexto de Facturación
    class Vehiculo {
      private _tarifa: Tarifa;
      private _contrato: Contrato;
    }
    ```

## 2. Context Maps
- **Mapeo de Relaciones**:
  - Definir claramente las relaciones entre contextos
  - Tipos de relaciones:
    - Partnership: Colaboración estrecha
    - Shared Kernel: Compartir código común
    - Customer-Supplier: Relación cliente-proveedor
    - Conformist: Adaptación a otro contexto
    - Anticorruption Layer: Capa de protección
  - Ejemplo:
    ```typescript
    // Anticorruption Layer
    class VehiculoAdapter {
      static toFacturacion(vehiculo: Vehiculo): VehiculoFacturacion {
        return new VehiculoFacturacion(
          vehiculo.id.value,
          vehiculo.matricula.value
        );
      }
    }
    ```

## 3. Ubiquitous Language
- **Lenguaje Común**:
  - Usar términos del dominio en todo el código
  - Mantener consistencia en nombres y conceptos
  - Documentar el glosario del dominio
  - Ejemplo:
    ```typescript
    // ❌ Incorrecto
    class Car {
      private _plate: string;
      private _status: boolean;
    }

    // ✅ Correcto
    class Vehiculo {
      private _matricula: Matricula;
      private _estado: EstadoVehiculo;
    }
    ```

## 4. Agregados
- **Consistencia de Transacciones**:
  - Un agregado es una unidad de consistencia
  - Las transacciones deben afectar a un solo agregado
  - Usar eventos de dominio para sincronización entre agregados
  - Ejemplo:
    ```typescript
    class Vehiculo extends AggregateRoot {
      actualizarEstado(estado: EstadoVehiculo): void {
        this._estado = estado;
        this.addDomainEvent(
          new EstadoVehiculoActualizado(
            this.id,
            estado.toPrimitives()
          )
        );
      }
    }
    ```

## 5. Repositorios
- **Persistencia de Agregados**:
  - Un repositorio por agregado
  - Métodos básicos: save, find, delete
  - No exponer detalles de implementación
  - Ejemplo:
    ```typescript
    interface VehiculoRepository {
      save(vehiculo: Vehiculo): Promise<void>;
      find(id: VehiculoId): Promise<Vehiculo>;
      delete(id: VehiculoId): Promise<void>;
    }
    ```

## Comunicación entre Módulos
- Los módulos se comunican entre sí a través de eventos de dominio
- Los eventos de dominio se almacenan usando `CreateEventCommand` del módulo `@events/event-store`
- Los eventos se procesan posteriormente por manejadores dedicados registrados vía `ConsumeEventCommand`

## Estructura de Módulos
- Cada módulo debe tener una carpeta `domain`, `application`, e `infrastructure`
- La carpeta `domain` contiene el agregado raíz, eventos de dominio, y la interfaz del repositorio
- La carpeta `application` contiene los casos de uso, comandos, y manejadores
- La carpeta `infrastructure` contiene las implementaciones concretas de los repositorios y servicios

## Capa de Dominio
- Los agregados raíz son las entidades principales que encapsulan la lógica de negocio
- Los eventos de dominio se emiten desde los agregados raíz usando `addDomainEvent`
- Los eventos de dominio deben ser inmutables y contener solo los datos necesarios
- Los eventos de dominio deben implementar la interfaz `DomainEvent`

## Capa de Aplicación
- Los casos de uso deben ser inyectables y tener un método `execute`
- Los casos de uso deben usar el repositorio para persistir los cambios
- Los casos de uso deben obtener los eventos del agregado usando `pullDomainEvents`
- Los casos de uso deben almacenar los eventos usando `CreateEventCommand` del módulo `@events/event-store`
- Ejemplo de manejo de eventos en un caso de uso:
```typescript
async execute(id: AggregateId): Promise<void> {
  const aggregate = await this.repository.findById(id);
  aggregate.someAction(); // Esto emite eventos internamente
  await this.repository.save(aggregate);

  // Obtener y almacenar eventos
  const events = aggregate.pullDomainEvents();
  await Promise.all(
    events.map(async (event) => {
      await this.commandBus.execute(
        new CreateEventCommand(
          event
        )
      );
    })
  );
}
```

## Capa de Infraestructura
- Los repositorios deben implementar la interfaz definida en la capa de dominio
- Los repositorios deben manejar la persistencia de los agregados
- Los repositorios no deben emitir eventos directamente

## Eventos de Dominio
- Los eventos de dominio deben ser inmutables
- Los eventos de dominio deben contener solo los datos necesarios
- Los eventos de dominio deben implementar la interfaz `DomainEvent`
- Los eventos de dominio se emiten desde los agregados raíz
- Los eventos de dominio se almacenan usando `CreateEventCommand`
- Los eventos de dominio se procesan por manejadores dedicados

## Repositorios
- Los repositorios deben ser inyectables
- Los repositorios deben implementar la interfaz definida en la capa de dominio
- Los repositorios no deben emitir eventos directamente
- Los repositorios deben manejar la persistencia de los agregados

## Pruebas
- Las pruebas unitarias deben probar la lógica de dominio
- Las pruebas de integración deben probar la persistencia y los eventos
- Las pruebas deben verificar que los eventos se emiten correctamente
- Las pruebas deben verificar que los eventos se almacenan correctamente