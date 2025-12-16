"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqliteConnection = void 0;
const better_sqlite3_1 = __importDefault(require("better-sqlite3"));
const node_path_1 = __importDefault(require("node:path"));
const electron_1 = require("electron");
class SqliteConnection {
    db;
    constructor() {
        const file = node_path_1.default.join(electron_1.app.getPath("userData"), "chat.db");
        this.db = new better_sqlite3_1.default(file);
        this.db.pragma("journal_mode = WAL");
        this.init();
    }
    init() {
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
exports.SqliteConnection = SqliteConnection;
