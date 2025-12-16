import { ConversationId } from "./ConversationId";
import { Message } from "./Message";
import { DomainEvent } from "../../application/bus/DomainEventBus";
import { MessageSent } from "./events/MessageSent";

export class Conversation {
  private domainEvents: DomainEvent[] = [];

  private constructor(
    public readonly id: ConversationId,
    private title: string,
    private readonly createdAt: Date,
    private updatedAt: Date
  ) {}

  static create(id: ConversationId, title: string, now = new Date()) {
    const t = title?.trim();
    if (!t) throw new Error("Conversation title cannot be empty");
    if (t.length > 80) throw new Error("Conversation title too long");
    return new Conversation(id, t, now, now);
  }

  sendMessage(message: Message, now = new Date()) {
    // (invariants could go here: max rate, blocked users, etc.)
    this.updatedAt = now;
    this.domainEvents.push(new MessageSent(this.id.value, message.id.value, message.senderId.value));
  }

  toPrimitives() {
    return {
      id: this.id.value,
      title: this.title,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }

  pullDomainEvents() {
    const events = [...this.domainEvents];
    this.domainEvents = [];
    return events;
  }

  static rehydrate(p: { id: string; title: string; createdAt: string; updatedAt: string }) {
    return new Conversation(
      ConversationId.create(p.id),
      p.title,
      new Date(p.createdAt),
      new Date(p.updatedAt)
    );
  }
}