import { AggregateRoot } from '@Shared/domain/aggregate-root';
import { Uuid } from '@Shared/domain/value-objects/uuid';
import { UserName } from './value-objects/user-name';
import { UserEmail } from './value-objects/user-email';
import { UserCreado } from './events/user-creado';

/**
 * Agregado raíz que representa un Usuario en el contexto de backoffice
 * Encapsula la lógica de negocio relacionada con usuarios
 */
export class User extends AggregateRoot {
  /**
   * ID del usuario como Value Object compartido (Uuid)
   */
  protected readonly _id: Uuid;
  private readonly _name: UserName;
  private readonly _email: UserEmail;

  /**
   * Constructor privado para aplicar Factory Pattern
   * No se debe llamar directamente, usar el método estático create()
   */
  private constructor(id: Uuid, name: UserName, email: UserEmail) {
    super();
    this._id = id;
    this._name = name;
    this._email = email;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.deletedAt = null;
  }

  /**
   * Factory method para crear un nuevo usuario
   * Emite el evento de dominio UserCreado
   *
   * @param id - ID del usuario (Uuid)
   * @param name - Nombre del usuario
   * @param email - Email del usuario
   * @returns Nueva instancia de User
   */
  public static create(id: Uuid, name: UserName, email: UserEmail): User {
    const user = new User(id, name, email);

    // Emitir evento de dominio
    user.addDomainEvent(
      new UserCreado(user.id, {
        id: user.id,
        name: user.name.value(),
        email: user.email.value()
      })
    );

    return user;
  }

  /**
   * Getter para el ID del usuario
   * Implementa el getter abstracto de AggregateRoot
   * @returns El ID como string
   */
  get id(): string {
    return this._id.value();
  }

  /**
   * Getter para el ID como Value Object
   * @returns Uuid
   */
  get userId(): Uuid {
    return this._id;
  }

  /**
   * Getter para el nombre del usuario
   * @returns UserName
   */
  get name(): UserName {
    return this._name;
  }

  /**
   * Getter para el email del usuario
   * @returns UserEmail
   */
  get email(): UserEmail {
    return this._email;
  }

  /**
   * Convierte el agregado a primitivos para persistencia
   * @returns Objeto con los datos primitivos del usuario
   */
  public toPrimitives(): {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
  } {
    return {
      id: this._id.value(),
      name: this._name.value(),
      email: this._email.value(),
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      deletedAt: this.deletedAt
    };
  }

  /**
   * Reconstruye el agregado desde primitivos (para persistencia)
   * @param plainData - Datos primitivos del usuario
   * @returns Instancia de User reconstruida
   */
  public static fromPrimitives(plainData: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date | null;
  }): User {
    const user = new User(
      Uuid.fromString(plainData.id),
      UserName.fromString(plainData.name),
      UserEmail.fromString(plainData.email)
    );

    user.createdAt = plainData.createdAt;
    user.updatedAt = plainData.updatedAt;
    user.deletedAt = plainData.deletedAt || null;

    return user;
  }
}
