import { IConversationRepository } from "../../../domain/chat/IConversationRepository";
import { Conversation } from "../../../domain/chat/Conversation";
import { ConversationId } from "../../../domain/chat/ConversationId";
import { Message } from "../../../domain/chat/Message";
import { SqliteConnection } from "./SqliteConnection";

export class SqliteConversationRepository implements IConversationRepository {
  constructor(private conn: SqliteConnection) {}

  async saveConversation(convo: Conversation) {
    const p = convo.toPrimitives();
    this.conn.get().prepare(`
      INSERT INTO conversations (id, title, createdAt, updatedAt)
      VALUES (@id, @title, @createdAt, @updatedAt)
      ON CONFLICT(id) DO UPDATE SET
        title=excluded.title,
        updatedAt=excluded.updatedAt
    `).run(p);
  }

  async listConversations() {
    const rows = this.conn.get()
      .prepare(`SELECT * FROM conversations ORDER BY updatedAt DESC`)
      .all();
    return rows.map((r: any) => Conversation.rehydrate(r));
  }

  async findConversationById(id: ConversationId) {
    const row = this.conn.get()
      .prepare(`SELECT * FROM conversations WHERE id = ?`)
      .get(id.value);
      //@ts-ignore
    return row ? Conversation.rehydrate(row) : null;
  }

  async saveMessage(message: Message) {
    const p = message.toPrimitives();
    this.conn.get().prepare(`
      INSERT INTO messages (id, conversationId, senderId, text, createdAt)
      VALUES (@id, @conversationId, @senderId, @text, @createdAt)
    `).run(p);
  }

  async listMessages(conversationId: ConversationId) {
    const rows = this.conn.get()
      .prepare(`SELECT * FROM messages WHERE conversationId = ? ORDER BY createdAt ASC`)
      .all(conversationId.value);
    return rows.map((r: any) => Message.rehydrate(r));
  }
}