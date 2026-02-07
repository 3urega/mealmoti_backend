import { DomainEvent } from './domain-event';

/**
 * Comando fake para crear eventos
 * TODO: Reemplazar con la implementación real cuando esté disponible
 */
export class CreateEventCommand {
  constructor(public readonly event: DomainEvent) {}
}
