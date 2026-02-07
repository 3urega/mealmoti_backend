import { DomainEvent } from '@Shared/domain/event/domain-event';

/**
 * Evento de dominio que se emite cuando se crea un nuevo usuario
 */
export class UserCreado extends DomainEvent {
  static readonly EVENT_NAME = 'backoffice.user.created';

  constructor(
    aggregateId: string,
    body: {
      id: string;
      name: string;
      email: string;
    }
  ) {
    super(UserCreado.EVENT_NAME, aggregateId, body);
  }
}
