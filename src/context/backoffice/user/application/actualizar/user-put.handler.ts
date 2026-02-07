import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UserPutCommand } from './user-put.command';
import { UserUpdater } from './UserUpdater';
import { Uuid } from '@Shared/domain/value-objects/uuid';
import { UserName } from '../../domain/value-objects/user-name';
import { UserEmail } from '../../domain/value-objects/user-email';

/**
 * Handler del comando UserPutCommand
 *
 * Responsabilidades según las reglas DDD:
 * - Recibir el comando con datos primitivos
 * - Transformar primitivos a Value Objects (aquí se hace la transformación)
 * - Pasar Value Objects al caso de uso correspondiente
 * - El caso de uso trabaja exclusivamente con Value Objects
 *
 * NOTA: PUT solo actualiza usuarios existentes
 */
@CommandHandler(UserPutCommand)
export class UserPutHandler implements ICommandHandler<UserPutCommand> {
  constructor(private readonly userUpdater: UserUpdater) {}

  /**
   * Ejecuta el comando de actualización de usuario
   *
   * @param command - Comando con los datos primitivos del usuario
   * @returns Promise que se resuelve cuando se completa la operación
   */
  async execute(command: UserPutCommand): Promise<void> {
    const { id, name, email } = command;

    // Transformar primitivos a Value Objects (responsabilidad del Handler según reglas DDD)
    const userId = Uuid.fromString(id);
    const userName = UserName.fromString(name);
    const userEmail = UserEmail.fromString(email);

    // Actualizar el usuario usando UserUpdater
    await this.userUpdater.update(userId, userName, userEmail);
  }
}
