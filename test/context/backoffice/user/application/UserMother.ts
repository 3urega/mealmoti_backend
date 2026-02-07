import { User } from '@Backoffice/user/domain/user';
import { Uuid } from '@Shared/domain/value-objects/uuid';
import { UserName } from '@Backoffice/user/domain/value-objects/user-name';
import { UserEmail } from '@Backoffice/user/domain/value-objects/user-email';
import { UserPostRequest } from '@Backoffice/user/application/crear/user-post.request';
import { randomUUID } from 'crypto';
import { CreateUserRequest } from '@Backoffice/user/application/crear/CreateUserRequest';

/**
 * Object Mother para crear objetos User de dominio de prueba
 * Sigue el patrón Object Mother para facilitar la creación de datos de test
 */
export class UserMother {
  /**
   * Crea un User con valores aleatorios válidos
   * @returns User con datos aleatorios
   */
  static random(): User {
    const id = Uuid.fromString(randomUUID());
    const name = UserName.fromString(`User ${Math.random().toString(36).substring(7)}`);
    const email = UserEmail.fromString(`user${Math.random().toString(36).substring(7)}@example.com`);
    
    return User.create(id, name, email);
  }

  /**
   * Crea un User desde un UserPostRequest
   * @param request - Request con los datos del usuario
   * @returns User creado desde el request
   */
  static fromRequest(request: CreateUserRequest): User {
    
    return User.create(request.id, request.name, request.email);
  }

  /**
   * Crea un User con un ID específico
   * @param id - UUID del usuario
   * @returns User con el ID especificado
   */
  static withId(id: string): User {
    const userId = Uuid.fromString(id);
    const name = UserName.fromString(`User ${Math.random().toString(36).substring(7)}`);
    const email = UserEmail.fromString(`user${Math.random().toString(36).substring(7)}@example.com`);
    
    return User.create(userId, name, email);
  }

  /**
   * Crea un User con un nombre específico
   * @param name - Nombre del usuario
   * @returns User con el nombre especificado
   */
  static withName(name: string): User {
    const id = Uuid.fromString(randomUUID());
    const userName = UserName.fromString(name);
    const email = UserEmail.fromString(`user${Math.random().toString(36).substring(7)}@example.com`);
    
    return User.create(id, userName, email);
  }

  /**
   * Crea un User con un email específico
   * @param email - Email del usuario
   * @returns User con el email especificado
   */
  static withEmail(email: string): User {
    const id = Uuid.fromString(randomUUID());
    const name = UserName.fromString(`User ${Math.random().toString(36).substring(7)}`);
    const userEmail = UserEmail.fromString(email);
    
    return User.create(id, name, userEmail);
  }

  /**
   * Crea un User desde primitivos
   * @param primitives - Datos primitivos del usuario
   * @returns User creado desde primitivos
   */
  static fromPrimitives(primitives: {
    id: string;
    name: string;
    email: string;
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date | null;
  }): User {
    return User.fromPrimitives({
      id: primitives.id,
      name: primitives.name,
      email: primitives.email,
      createdAt: primitives.createdAt || new Date(),
      updatedAt: primitives.updatedAt || new Date(),
      deletedAt: primitives.deletedAt || null
    });
  }
}

