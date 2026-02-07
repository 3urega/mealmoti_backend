import { NestFactory } from '@nestjs/core';
import { INestApplication } from '@nestjs/common';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from '../../../app.module';
import * as compression from 'compression';
import helmet from 'helmet';
import { HttpExceptionFilter } from '../../../context/shared/infrastructure/http-exception.filter';
import * as http from 'http';

/**
 * Clase para inicializar y gestionar la aplicación NestJS en tests E2E
 * Similar a MoocBackendApp pero adaptada para NestJS
 */
export class BackendApp {
  private app: INestApplication | null = null;
  private _httpServer: http.Server | null = null;

  /**
   * Inicia la aplicación NestJS con todas las configuraciones necesarias
   * Similar a la función bootstrap() pero para testing
   */
  async start(): Promise<void> {
    // Crear la aplicación NestJS sin logs para tests
    this.app = await NestFactory.create(AppModule, {
      logger: false // Desactivar logs durante tests
    });

    // Aplicar las mismas configuraciones que en main.ts
    // Seguridad
    this.app.use(helmet());

    // Compresión
    this.app.use(compression());

    // CORS
    this.app.enableCors();

    // Validación global
    this.app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
          enableImplicitConversion: true
        }
      })
    );

    // Manejo global de excepciones
    this.app.useGlobalFilters(new HttpExceptionFilter());

    // Inicializar la aplicación (sin escuchar en un puerto específico para tests)
    await this.app.init();

    // Obtener el servidor HTTP para supertest
    this._httpServer = this.app.getHttpServer() as http.Server;
  }

  /**
   * Detiene la aplicación y cierra todas las conexiones
   */
  async stop(): Promise<void> {
    if (this.app) {
      await this.app.close();
      this.app = null;
      this._httpServer = null;
    }
  }

  /**
   * Obtiene el servidor HTTP para usar con supertest
   * @returns El servidor HTTP de Express
   */
  get httpServer(): http.Server {
    if (!this._httpServer) {
      throw new Error('Application not started. Call start() first.');
    }
    return this._httpServer;
  }
}
