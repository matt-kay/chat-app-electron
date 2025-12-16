export interface DomainEvent {
  readonly name: string;
  readonly occurredAt: Date;
}

export type DomainEventHandler<T extends DomainEvent> = (event: T) => void | Promise<void>;

export interface DomainEventBus {
  publish(events: DomainEvent[]): Promise<void>;
  subscribe<T extends DomainEvent>(eventName: string, handler: DomainEventHandler<T>): void;
}