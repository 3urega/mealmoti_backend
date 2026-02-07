/**
 * Value Object para el email de un usuario
 * Valida que el email tenga un formato válido
 */
export class UserEmail {
  private readonly _value: string;
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  private static readonly MAX_LENGTH = 255;

  constructor(value: string) {
    this.ensureValidValue(value);
    this._value = value.trim().toLowerCase();
  }

  private ensureValidValue(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('El email del usuario no puede estar vacío');
    }

    const trimmedValue = value.trim();
    if (trimmedValue.length > UserEmail.MAX_LENGTH) {
      throw new Error(`El email del usuario no puede exceder ${UserEmail.MAX_LENGTH} caracteres`);
    }

    if (!UserEmail.EMAIL_REGEX.test(trimmedValue)) {
      throw new Error(`El email '${trimmedValue}' no tiene un formato válido`);
    }
  }

  public static fromString(value: string): UserEmail {
    return new UserEmail(value);
  }

  public static create(value: string): UserEmail {
    return new UserEmail(value);
  }

  public equals(other: UserEmail): boolean {
    return this._value === other._value;
  }

  public value(): string {
    return this._value;
  }

  public toPrimitives(): string {
    return this._value;
  }

  public static fromPrimitives(value: string): UserEmail {
    return new UserEmail(value);
  }

  public toString(): string {
    return this._value;
  }
}
