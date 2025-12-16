import { IConversationRepository } from "../../../domain/chat/IConversationRepository";
import { ConversationId } from "../../../domain/chat/ConversationId";

export class GetConversationMessagesHandler {
  constructor(private repo: IConversationRepository) {}
  async execute(conversationId: string) {
    const msgs = await this.repo.listMessages(ConversationId.create(conversationId));
    return msgs.map(m => m.toPrimitives());
  }
}