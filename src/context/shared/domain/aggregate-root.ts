import { DomainEvent } from './event/domain-event';

export abstract class AggregateRoot {
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  private _domainEvents: DomainEvent[] = [];

  /**
   * Getter abstracto para el ID del agregado
   * Los agregados deben implementar este getter
   * - Si usan primitivos: definir 'protected _id: string' y devolver this._id
   * - Si usan Value Objects: definir 'protected _id: {ValueObjectId}' y devolver this._id.value()
   */
  abstract get id(): string;

  get domainEvents(): DomainEvent[] {
    return [...this._domainEvents];
  }

  addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }

  pullDomainEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this.clearDomainEvents();
    return events;
  }

  clearDomainEvents(): void {
    this._domainEvents = [];
  }
}
