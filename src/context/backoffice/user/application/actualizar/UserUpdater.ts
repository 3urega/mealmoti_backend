import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { UserRepository } from '../../domain/user.repository';
import { User } from '../../domain/user';
import { Uuid } from '@Shared/domain/value-objects/uuid';
import { UserName } from '../../domain/value-objects/user-name';
import { UserEmail } from '../../domain/value-objects/user-email';

/**
 * Caso de uso para actualizar un usuario existente
 *
 * Según las reglas DDD:
 * - Trabaja exclusivamente con Value Objects (no acepta primitivos)
 * - Ejecuta la lógica de negocio del dominio
 * - Maneja la persistencia del agregado
 */
@Injectable()
export class UserUpdater {
  constructor(
    @Inject('UserRepository')
    private readonly repository: UserRepository
  ) {}

  /**
   * Actualiza un usuario existente
   *
   * @param id - ID del usuario a actualizar (Value Object Uuid)
   * @param name - Nuevo nombre del usuario (Value Object UserName)
   * @param email - Nuevo email del usuario (Value Object UserEmail)
   * @returns Promise que se resuelve cuando se completa la actualización
   * @throws NotFoundException si el usuario no existe
   */
  async update(id: Uuid, name: UserName, email: UserEmail): Promise<void> {
    // Buscar el usuario existente
    const existingUser = await this.repository.findById(id);

    if (!existingUser) {
      throw new NotFoundException(`Usuario con ID ${id.value()} no encontrado`);
    }

    // Reconstruir el agregado con los nuevos valores
    // Usamos fromPrimitives para mantener los timestamps originales
    const updatedUser = User.fromPrimitives({
      id: id.value(),
      name: name.value(),
      email: email.value(),
      createdAt: existingUser.createdAt,
      updatedAt: new Date(), // Actualizar el timestamp de modificación
      deletedAt: existingUser.deletedAt
    });

    // Persistir el agregado actualizado
    await this.repository.save(updatedUser);
  }
}
