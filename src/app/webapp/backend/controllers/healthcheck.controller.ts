import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

@Controller('healthcheck') // El prefijo 'webapp' se agrega automáticamente por RouterModule
export class HealthcheckController {
  @Get()
  @HttpCode(HttpStatus.OK)
  check(): void {
    // No devuelve nada, solo responde con 200 OK
    // Esto indica que el servicio está funcionando correctamente
  }
}
