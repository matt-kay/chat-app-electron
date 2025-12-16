"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoCompleted = void 0;
class TodoCompleted {
    todoId;
    name = "TodoCompleted";
    occurredAt = new Date();
    constructor(todoId) {
        this.todoId = todoId;
    }
}
exports.TodoCompleted = TodoCompleted;
