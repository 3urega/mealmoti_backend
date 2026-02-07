import { Uuid } from "@Shared/domain/value-objects/uuid";
import { randomUUID } from 'crypto';

export class UuidMother {
  static create(value: string): Uuid {
    return Uuid.fromString(value);
  }

  static random(): Uuid {
    return this.create(randomUUID());
  }
}