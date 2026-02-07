import { DomainEvent } from './domain-event';

export interface DomainEventSubscriber<T extends DomainEvent> {
  subscribedTo(): string[];
  handle(event: T): Promise<void>;
}

export interface DomainEventBus {
  publish(events: DomainEvent[]): Promise<void>;
}
