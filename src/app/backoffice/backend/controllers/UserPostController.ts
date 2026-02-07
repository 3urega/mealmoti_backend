import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { UserPostDto } from '@Backoffice/user/infrastructure/dtos/user-post.dto';
import { UserPostCommand } from '@Backoffice/user/application/crear/user-post.command';

@Controller('users')
export class UserPostController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: UserPostDto): Promise<void> {
    // El Command recibe un request con primitivos, no el DTO completo
    // El ID viene del frontend en el DTO
    await this.commandBus.execute(
      new UserPostCommand({
        id: dto.id,
        name: dto.name,
        email: dto.email
      })
    );
  }
}
