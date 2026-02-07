import { StringValueObject } from '@Shared/domain/value-objects/stringValueObject';
/**
 * Value Object para el nombre de un usuario
 * Valida que el nombre no esté vacío y tenga una longitud válida
 */
export class UserName extends StringValueObject {
  private static readonly MIN_LENGTH = 1;
  private static readonly MAX_LENGTH = 255;

  constructor(value: string) {
    super(value.trim());
    this.ensureValidValue(value);
  }

  private ensureValidValue(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('El nombre del usuario no puede estar vacío');
    }

    const trimmedValue = value.trim();
    if (trimmedValue.length < UserName.MIN_LENGTH) {
      throw new Error(`El nombre del usuario debe tener al menos ${UserName.MIN_LENGTH} carácter`);
    }

    if (trimmedValue.length > UserName.MAX_LENGTH) {
      throw new Error(`El nombre del usuario no puede exceder ${UserName.MAX_LENGTH} caracteres`);
    }
  }

  public static fromString(value: string): UserName {
    return new UserName(value);
  }

  public static create(value: string): UserName {
    return new UserName(value);
  }

  public equals(other: StringValueObject): boolean {
    if (!(other instanceof UserName)) {
      return false;
    }
    return this.value() === other.value();
  }

  public toPrimitives(): string {
    return this.value();
  }

  public static fromPrimitives(value: string): UserName {
    return new UserName(value);
  }

  public toString(): string {
    return this.value();
  }
}
