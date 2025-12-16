import { Conversation } from "./Conversation";
import { ConversationId } from "./ConversationId";
import { Message } from "./Message";

export interface IConversationRepository {
  saveConversation(convo: Conversation): Promise<void>;
  listConversations(): Promise<Conversation[]>;
  findConversationById(id: ConversationId): Promise<Conversation | null>;

  saveMessage(message: Message): Promise<void>;
  listMessages(conversationId: ConversationId): Promise<Message[]>;
}