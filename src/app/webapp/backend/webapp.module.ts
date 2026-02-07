import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { HealthcheckController } from './controllers/healthcheck.controller';

@Module({
  imports: [
    RouterModule.register([
      {
        path: 'webapp', // Prefijo para todos los controladores de este módulo
        module: WebAppModule
      }
    ])
  ],
  controllers: [HealthcheckController],
  providers: [],
  exports: []
})
export class WebAppModule {}
