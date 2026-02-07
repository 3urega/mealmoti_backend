import { Controller, Param, Put, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { UserPutDto } from '@Backoffice/user/infrastructure/dtos/user-put.dto';
import { UserPutCommand } from '@Backoffice/user/application/actualizar/user-put.command';

@Controller('users')
export class UserPutController {
  constructor(private readonly commandBus: CommandBus) {}

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async update(@Param('id') id: string, @Body() dto: UserPutDto): Promise<void> {
    // El Command recibe solo primitivos, no el DTO completo
    await this.commandBus.execute(new UserPutCommand(id, dto.name, dto.email));
  }
}
