import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CreateEventCommand } from './create-event.command';
import { AggregateRoot } from '@Shared/domain/aggregate-root';

export interface EventContext {
  brandId?: string | null;
  locationId?: string | null;
  updatedBy: string;
}

@Injectable()
export class EventPublisherHelper {
  constructor(private readonly commandBus: CommandBus) {}

  /**
   * Publica todos los eventos de dominio de un agregado con el contexto adecuado
   * @param aggregate - El agregado que contiene los eventos
   * @param context - Contexto con brandId, locationId y updatedBy
   */
  async publishDomainEvents(aggregate: AggregateRoot, context: EventContext): Promise<void> {
    const events = aggregate.pullDomainEvents();

    if (events.length === 0) {
      console.log(`📤 [EVENT_PUBLISHER] No hay eventos para publicar`);
      return;
    }

    // Validar que tenemos updatedBy
    if (!context.updatedBy) {
      console.error(`❌ [EVENT_PUBLISHER] ERROR: updatedBy es requerido pero está vacío`);
      console.error(`❌ [EVENT_PUBLISHER] Contexto recibido:`, context);
      throw new Error('updatedBy es requerido para publicar eventos');
    }

    console.log(`📤 [EVENT_PUBLISHER] Publicando ${events.length} eventos con contexto:`, {
      brandId: context.brandId,
      locationId: context.locationId,
      updatedBy: context.updatedBy
    });

    await Promise.all(
      events.map(async event => {
        // Añadir contexto al evento
        event.addContext(context.brandId, context.locationId, context.updatedBy);

        console.log(
          `📤 [EVENT_PUBLISHER] Publicando evento: ${event.eventName} para agregado: ${event.aggregateId} con updatedBy: ${context.updatedBy}`
        );

        // Publicar el evento
        const createEventCommand = new CreateEventCommand(event);
        await this.commandBus.execute(createEventCommand);
      })
    );

    console.log(`✅ [EVENT_PUBLISHER] Todos los eventos publicados exitosamente`);
  }
}
