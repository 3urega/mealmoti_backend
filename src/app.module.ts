import { Module } from '@nestjs/common';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { BackendModule } from '@backoffice/backend/backend.module';
import { WebAppModule } from '@webapp/backend/webapp.module';
import { UserSchema } from '@Backoffice/user/infrastructure/persistence/typeorm/user.schema';

@Module({
  imports: [
    // Configuración de variables de entorno
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.development', '.env']
    }),

    // Configuración de la base de datos PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        const nodeEnv = configService.get<string>('NODE_ENV', 'development');
        const isTest = nodeEnv === 'test';

        // Configurar logging de TypeORM
        // Solo muestra errores y warnings (menos ruido)
        let typeormLogging: boolean | ('query' | 'error' | 'schema' | 'warn' | 'info' | 'log' | 'migration')[];
        if (isTest) {
          typeormLogging = false; // Sin logs en tests
        } else {
          typeormLogging = ['error', 'warn']; // Solo errores y warnings
        }

        return {
          type: 'postgres',
          host: configService.get<string>('DATABASE_HOST'),
          port: configService.get<number>('DATABASE_PORT'),
          username: configService.get<string>('DATABASE_USERNAME'),
          password: configService.get<string>('DATABASE_PASSWORD'),
          database: configService.get<string>('DATABASE_NAME'),
          autoLoadEntities: true,
          // Usar solo el schema explícito - autoLoadEntities se encargará del resto
          // Esto evita problemas con rutas y patrones glob en diferentes entornos
          entities: [UserSchema],
          // Las migraciones se ejecutan manualmente, no se cargan automáticamente aquí
          migrations: [],
          migrationsRun: false, // Ejecutar migraciones manualmente con npm run migration:run
          // En tests, usar synchronize para crear las tablas automáticamente
          // En producción, NUNCA usar synchronize, usar migraciones
          synchronize: isTest,
          dropSchema: false, // NUNCA usar dropSchema en producción
          logging: typeormLogging
        };
      }
    }),

    // Módulos de la aplicación
    BackendModule,
    WebAppModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
