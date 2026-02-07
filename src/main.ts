import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import * as compression from 'compression';
import helmet from 'helmet';
import { HttpExceptionFilter } from './context/shared/infrastructure/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Seguridad - Helmet protege contra vulnerabilidades comunes
  app.use(helmet());

  // Compresión - Reduce el tamaño de las respuestas HTTP
  app.use(compression());

  // CORS - Permite solicitudes desde otros orígenes
  app.enableCors();

  // Validación global - Valida automáticamente los DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Elimina propiedades que no están en el DTO
      forbidNonWhitelisted: true, // Lanza error si hay propiedades no permitidas
      transform: true, // Transforma los objetos al tipo del DTO
      transformOptions: {
        enableImplicitConversion: true // Convierte tipos automáticamente
      }
    })
  );

  // Manejo global de excepciones - Captura y formatea todos los errores
  app.useGlobalFilters(new HttpExceptionFilter());

  // Configuración
  const port = configService.get<number>('PORT', 3000);
  const env = configService.get<string>('NODE_ENV', 'development');

  await app.listen(port);

  // Logging mejorado
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📦 Environment: ${env}`);
  console.log(`⏰ Started at: ${new Date().toISOString()}`);
  console.log(`Press CTRL-C to stop\n`);
}

void bootstrap();
