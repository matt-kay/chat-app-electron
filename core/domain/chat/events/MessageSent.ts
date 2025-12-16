import { DomainEvent } from "../../../application/bus/DomainEventBus";

export class MessageSent implements DomainEvent {
  readonly name = "MessageSent";
  readonly occurredAt = new Date();
  constructor(
    public readonly conversationId: string,
    public readonly messageId: string,
    public readonly senderId: string
  ) {}
}