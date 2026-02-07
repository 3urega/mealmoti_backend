import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

@Controller('healthcheck')
export class HealthcheckController {
  @Get()
  @HttpCode(HttpStatus.OK)
  check(): void {
    // No devuelve nada, solo responde con 200 OK
    // Esto indica que el servicio está funcionando correctamente
  }
}
