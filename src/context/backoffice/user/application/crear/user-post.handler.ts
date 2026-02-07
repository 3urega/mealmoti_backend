import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UserPostCommand } from './user-post.command';
import { UserCreator } from './UserCreator';
import { Uuid } from '@Shared/domain/value-objects/uuid';
import { UserName } from '../../domain/value-objects/user-name';
import { UserEmail } from '../../domain/value-objects/user-email';

/**
 * Handler del comando UserPostCommand
 *
 * Responsabilidades según las reglas DDD:
 * - Recibir el comando con datos primitivos
 * - Transformar primitivos a Value Objects (aquí se hace la transformación)
 * - Pasar Value Objects al caso de uso correspondiente
 * - El caso de uso trabaja exclusivamente con Value Objects
 */
@CommandHandler(UserPostCommand)
export class UserPostHandler implements ICommandHandler<UserPostCommand> {
  constructor(private readonly userCreator: UserCreator) {}

  /**
   * Ejecuta el comando de creación de usuario
   *
   * @param command - Comando con los datos primitivos del usuario
   * @returns Promise que se resuelve cuando se completa la operación
   */
  async execute(command: UserPostCommand): Promise<void> {
    const { request } = command;
    const { id, name, email } = request;

    // Transformar primitivos a Value Objects (responsabilidad del Handler según reglas DDD)
    const userId = Uuid.fromString(id);
    const userName = UserName.fromString(name);
    const userEmail = UserEmail.fromString(email);

    // Crear el usuario usando UserCreator
    await this.userCreator.create({id: userId, name: userName, email: userEmail});
  }
}
