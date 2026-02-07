import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { RouterModule } from '@nestjs/core';
import { HealthcheckController } from './controllers/healthcheck.controller';
import { UserPostController } from './controllers/UserPostController';
import { UserPutController } from './controllers/UserPutController';
import { UserPostHandler } from '@Backoffice/user/application/crear/user-post.handler';
import { UserPutHandler } from '@Backoffice/user/application/actualizar/user-put.handler';
import { UserCreator } from '@Backoffice/user/application/crear/UserCreator';
import { UserUpdater } from '@Backoffice/user/application/actualizar/UserUpdater';
import { TypeOrmUserRepository } from '@Backoffice/user/infrastructure/persistence/typeorm/typeorm-user.repository';

@Module({
  imports: [
    CqrsModule,
    RouterModule.register([
      {
        path: 'backoffice', // Prefijo para todos los controladores de este módulo
        module: BackendModule
      }
    ])
  ],
  controllers: [HealthcheckController, UserPostController, UserPutController],
  providers: [
    // Handlers de comandos
    UserPostHandler,
    UserPutHandler,
    // Casos de uso
    UserCreator,
    UserUpdater,
    // Repositorios
    TypeOrmUserRepository,
    {
      provide: 'UserRepository',
      useExisting: TypeOrmUserRepository
    }
  ],
  exports: []
})
export class BackendModule {}
