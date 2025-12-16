"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SqliteTodoRepository = void 0;
const Todo_1 = require("../../../domain/todo/Todo");
class SqliteTodoRepository {
    conn;
    constructor(conn) {
        this.conn = conn;
    }
    async save(todo) {
        const p = todo.toPrimitives();
        const db = this.conn.get();
        db.prepare(`
      INSERT INTO todos (id,title,status,createdAt,updatedAt)
      VALUES (@id,@title,@status,@createdAt,@updatedAt)
      ON CONFLICT(id) DO UPDATE SET
        title=excluded.title,
        status=excluded.status,
        updatedAt=excluded.updatedAt
    `).run(p);
    }
    async findById(id) {
        const row = this.conn.get()
            .prepare("SELECT * FROM todos WHERE id = ?")
            .get(id.value);
        //@ts-ignore
        return row ? Todo_1.Todo.rehydrate(row) : null;
    }
    async list() {
        const rows = this.conn.get()
            .prepare("SELECT * FROM todos ORDER BY createdAt DESC")
            .all();
        return rows.map((r) => Todo_1.Todo.rehydrate(r));
    }
    async delete(id) {
        this.conn.get().prepare("DELETE FROM todos WHERE id = ?").run(id.value);
    }
}
exports.SqliteTodoRepository = SqliteTodoRepository;
