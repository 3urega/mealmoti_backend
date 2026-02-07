import { User } from './user';
import { Uuid } from '@Shared/domain/value-objects/uuid';

/**
 * Interfaz del repositorio de usuarios en la capa de dominio
 * Define los métodos necesarios para persistir y recuperar usuarios
 * La implementación concreta se encuentra en la capa de infraestructura
 */
export interface UserRepository {
  /**
   * Guarda un usuario en el repositorio
   * Si el usuario ya existe, lo actualiza
   * Si no existe, lo crea
   *
   * @param user - Instancia del agregado User a guardar
   * @returns Promise que se resuelve cuando se completa la operación
   */
  save(user: User): Promise<void>;

  /**
   * Busca un usuario por su ID
   *
   * @param id - ID del usuario (Value Object Uuid)
   * @returns Promise que se resuelve con el usuario encontrado o null si no existe
   */
  findById(id: Uuid): Promise<User | null>;
}
