import Database from "better-sqlite3";
import path from "node:path";
import { app } from "electron";

export class SqliteConnection {
  private db: Database.Database;

  constructor() {
    const file = path.join(app.getPath("userData"), "chat.db");
    this.db = new Database(file);
    this.db.pragma("journal_mode = WAL");
    this.init();
  }

  private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS conversations (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS messages (
        id TEXT PRIMARY KEY,
        conversationId TEXT NOT NULL,
        senderId TEXT NOT NULL,
        text TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        FOREIGN KEY(conversationId) REFERENCES conversations(id)
      );

      CREATE INDEX IF NOT EXISTS idx_messages_convo_time
      ON messages(conversationId, createdAt);
    `);
  }

  get() {
    return this.db;
  }
}