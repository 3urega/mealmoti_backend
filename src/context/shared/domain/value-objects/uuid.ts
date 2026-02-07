/**
 * Value Object compartido para representar un UUID
 * Usado como ID de agregados en todo el dominio
 * Valida que el valor sea un UUID válido (cualquier versión)
 */
export class Uuid {
  private readonly _value: string;

  constructor(value: string) {
    this.ensureValidValue(value);
    this._value = value;
  }

  private ensureValidValue(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new Error('El UUID no puede estar vacío');
    }

    // Validar formato UUID (cualquier versión: 1-5)
    // Formato: 8-4-4-4-12 caracteres hexadecimales separados por guiones
    // Ejemplo válido: 550e8400-e29b-41d4-a716-446655440000
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    
    if (!uuidRegex.test(value)) {
      throw new Error(`El valor '${value}' no es un UUID válido`);
    }

    // Validación adicional: verificar que tenga exactamente 36 caracteres (32 hex + 4 guiones)
    if (value.length !== 36) {
      throw new Error(`El UUID debe tener exactamente 36 caracteres, pero tiene ${value.length}`);
    }
  }

  /**
   * Crea un UUID desde un string
   * @param value - String que representa un UUID
   * @returns Nueva instancia de Uuid
   */
  public static fromString(value: string): Uuid {
    return new Uuid(value);
  }

  /**
   * Crea un UUID desde un string (alias de fromString)
   * @param value - String que representa un UUID
   * @returns Nueva instancia de Uuid
   */
  public static create(value: string): Uuid {
    return new Uuid(value);
  }

  /**
   * Compara este UUID con otro
   * @param other - Otro UUID para comparar
   * @returns true si son iguales, false en caso contrario
   */
  public equals(other: Uuid): boolean {
    return this._value === other._value;
  }

  /**
   * Obtiene el valor primitivo del UUID
   * @returns El UUID como string
   */
  public value(): string {
    return this._value;
  }

  /**
   * Convierte el UUID a primitivos para persistencia
   * @returns El UUID como string
   */
  public toPrimitives(): string {
    return this._value;
  }

  /**
   * Reconstruye un UUID desde primitivos
   * @param value - String que representa un UUID
   * @returns Nueva instancia de Uuid
   */
  public static fromPrimitives(value: string): Uuid {
    return new Uuid(value);
  }

  /**
   * Convierte el UUID a string
   * @returns El UUID como string
   */
  public toString(): string {
    return this._value;
  }
}
