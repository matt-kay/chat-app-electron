import { MessageId } from "./MessageId";
import { ConversationId } from "./ConversationId";
import { UserId } from "./UserId";
import { MessageText } from "./MessageText";

export class Message {
  private constructor(
    public readonly id: MessageId,
    public readonly conversationId: ConversationId,
    public readonly senderId: UserId,
    private text: MessageText,
    public readonly createdAt: Date
  ) {}

  static create(params: {
    id: MessageId;
    conversationId: ConversationId;
    senderId: UserId;
    text: MessageText;
    now?: Date;
  }) {
    return new Message(params.id, params.conversationId, params.senderId, params.text, params.now ?? new Date());
  }

  toPrimitives() {
    return {
      id: this.id.value,
      conversationId: this.conversationId.value,
      senderId: this.senderId.value,
      text: this.text.value,
      createdAt: this.createdAt.toISOString(),
    };
  }

  static rehydrate(p: {
    id: string; conversationId: string; senderId: string; text: string; createdAt: string;
  }) {
    return new Message(
      MessageId.create(p.id),
      ConversationId.create(p.conversationId),
      UserId.create(p.senderId),
      MessageText.create(p.text),
      new Date(p.createdAt)
    );
  }
}