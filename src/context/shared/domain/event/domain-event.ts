export abstract class DomainEvent {
  readonly occurredOn: Date;
  readonly eventName: string;
  readonly aggregateId: string;
  readonly body: Record<string, any>;
  private _brandId?: string | null;
  private _locationId?: string | null;
  private _updatedBy?: string | null;

  constructor(eventName: string, aggregateId: string, body: Record<string, any> = {}) {
    this.occurredOn = new Date();
    this.eventName = eventName;
    this.aggregateId = aggregateId;
    this.body = body;
  }

  addContext(brandId?: string | null, locationId?: string | null, updatedBy?: string | null): void {
    this._brandId = brandId;
    this._locationId = locationId;
    this._updatedBy = updatedBy;
  }

  get brandId(): string | null | undefined {
    return this._brandId;
  }

  get locationId(): string | null | undefined {
    return this._locationId;
  }

  get updatedBy(): string | null | undefined {
    return this._updatedBy;
  }

  totSring(): string {
    return `${this.eventName}:${this.aggregateId}`;
  }

  toPrimitives(): any {
    return {
      eventName: this.eventName,
      aggregateId: this.aggregateId,
      occurredOn: this.occurredOn,
      body: this.body,
      brandId: this._brandId,
      locationId: this._locationId,
      updatedBy: this._updatedBy
    };
  }
}
