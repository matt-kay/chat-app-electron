import { DomainEvent, DomainEventBus, DomainEventHandler } from "./DomainEventBus";

export class InMemoryEventBus implements DomainEventBus {
  private handlers = new Map<string, DomainEventHandler<any>[]>();

  subscribe(eventName: string, handler: DomainEventHandler<any>) {
    const list = this.handlers.get(eventName) ?? [];
    list.push(handler);
    this.handlers.set(eventName, list);
  }

  async publish(events: DomainEvent[]) {
    for (const e of events) {
      const list = this.handlers.get(e.name) ?? [];
      for (const h of list) await h(e);
    }
  }
}