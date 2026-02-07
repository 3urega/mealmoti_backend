import { Controller, Get, Res, HttpCode, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // Ejemplo 1: Patrón Express (trabajando directamente con Response)
  // Equivalente a tu StatusGetController
  @Get('status-express')
  statusExpress(@Res() res: Response): void {
    res.status(HttpStatus.OK).send();
  }

  // Ejemplo 2: Patrón NestJS declarativo (recomendado)
  @Get('status-nestjs')
  @HttpCode(HttpStatus.OK)
  statusNestJS(): void {
    // No devuelve nada, solo responde con 200 OK
  }

  // Ejemplo 3: Usando @Res() con passthrough (híbrido)
  @Get('status-hybrid')
  statusHybrid(@Res({ passthrough: true }) res: Response): { status: string } {
    res.status(HttpStatus.OK);
    // Puedes devolver un valor y NestJS lo serializará
    return { status: 'OK' };
  }
}
