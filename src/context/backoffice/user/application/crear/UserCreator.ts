import { Injectable, Inject } from '@nestjs/common';
import { UserRepository } from '../../domain/user.repository';
import { User } from '../../domain/user';
import { CreateUserRequest } from './CreateUserRequest';

/**
 * Caso de uso para crear un nuevo usuario
 *
 * Según las reglas DDD:
 * - Trabaja exclusivamente con Value Objects (no acepta primitivos)
 * - Ejecuta la lógica de negocio del dominio
 * - Maneja la persistencia del agregado
 */
@Injectable()
export class UserCreator {
  constructor(
    @Inject('UserRepository')
    private readonly repository: UserRepository
  ) {}

  /**
   * Crea un nuevo usuario
   *
   * @param id - ID del usuario (Value Object Uuid)
   * @param name - Nombre del usuario (Value Object UserName)
   * @param email - Email del usuario (Value Object UserEmail)
   * @returns Promise que se resuelve cuando se completa la creación
   */
  async create(request: CreateUserRequest): Promise<void> {
    // Crear el agregado (esto emite el evento UserCreado)
    const user = User.create(request.id, request.name, request.email);

    // Persistir el agregado
    await this.repository.save(user);
  }
}
