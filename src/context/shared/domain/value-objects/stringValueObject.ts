export abstract class StringValueObject {
  protected readonly _value: string;

  constructor(value: string) {
    this._value = value;
  }

  value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  equals(other: StringValueObject): boolean {
    return this._value === other._value;
  }
}