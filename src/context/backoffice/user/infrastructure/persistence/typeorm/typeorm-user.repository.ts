import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { UserRepository } from '@Backoffice/user/domain/user.repository';
import { User } from '@Backoffice/user/domain/user';
import { UserSchema } from './user.schema';
import { UserSchemaInterface } from '@Backoffice/user/domain/user-schema.interface';
import { Uuid } from '@Shared/domain/value-objects/uuid';

/**
 * Implementación del repositorio de usuarios usando TypeORM
 *
 * Responsabilidades:
 * - Traducir entre objetos de dominio (User) y datos de persistencia (UserSchemaInterface)
 * - Usar toPrimitives() y fromPrimitives() para la conversión
 * - Manejar la persistencia usando DataSource directamente
 *
 * Según las reglas DDD:
 * - Usa DataSource directamente con TypeORM
 * - Evita dependencias circulares
 * - Implementa la interfaz del dominio
 */
@Injectable()
export class TypeOrmUserRepository implements UserRepository {
  private repository: Repository<UserSchemaInterface>;

  constructor(private readonly dataSource: DataSource) {
    this.repository = this.dataSource.getRepository(UserSchema);
  }

  /**
   * Guarda un usuario en el repositorio
   * Si el usuario ya existe (mismo ID), lo actualiza
   * Si no existe, lo crea
   *
   * @param user - Instancia del agregado User a guardar
   * @returns Promise que se resuelve cuando se completa la operación
   */
  async save(user: User): Promise<void> {
    // Convertir el agregado de dominio a primitivos para persistencia
    const data = user.toPrimitives();

    // Guardar en la base de datos usando TypeORM
    await this.repository.save(data);
  }

  /**
   * Busca un usuario por su ID
   *
   * @param id - ID del usuario (Value Object Uuid)
   * @returns Promise que se resuelve con el usuario encontrado o null si no existe
   */
  async findById(id: Uuid): Promise<User | null> {
    // Buscar en la base de datos
    const entity = await this.repository.findOne({
      where: { id: id.value() }
    });

    // Si no existe, devolver null
    if (!entity) {
      return null;
    }

    // Reconstruir el agregado desde los datos de persistencia
    return User.fromPrimitives({
      id: entity.id,
      name: entity.name,
      email: entity.email,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      deletedAt: entity.deletedAt
    });
  }
}
