"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoCreated = void 0;
class TodoCreated {
    todoId;
    title;
    name = "TodoCreated";
    occurredAt = new Date();
    constructor(todoId, title) {
        this.todoId = todoId;
        this.title = title;
    }
}
exports.TodoCreated = TodoCreated;
