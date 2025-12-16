"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqliteConversationRepository = void 0;
const Conversation_1 = require("../../../domain/chat/Conversation");
const Message_1 = require("../../../domain/chat/Message");
class SqliteConversationRepository {
    conn;
    constructor(conn) {
        this.conn = conn;
    }
    async saveConversation(convo) {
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
        return rows.map((r) => Conversation_1.Conversation.rehydrate(r));
    }
    async findConversationById(id) {
        const row = this.conn.get()
            .prepare(`SELECT * FROM conversations WHERE id = ?`)
            .get(id.value);
        //@ts-ignore
        return row ? Conversation_1.Conversation.rehydrate(row) : null;
    }
    async saveMessage(message) {
        const p = message.toPrimitives();
        this.conn.get().prepare(`
      INSERT INTO messages (id, conversationId, senderId, text, createdAt)
      VALUES (@id, @conversationId, @senderId, @text, @createdAt)
    `).run(p);
    }
    async listMessages(conversationId) {
        const rows = this.conn.get()
            .prepare(`SELECT * FROM messages WHERE conversationId = ? ORDER BY createdAt ASC`)
            .all(conversationId.value);
        return rows.map((r) => Message_1.Message.rehydrate(r));
    }
}
exports.SqliteConversationRepository = SqliteConversationRepository;
