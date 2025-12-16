"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Todo = void 0;
const TodoId_1 = require("./TodoId");
const TodoTitle_1 = require("./TodoTitle");
const TodoCreated_1 = require("./events/TodoCreated");
const TodoCompleted_1 = require("./events/TodoCompleted");
class Todo {
    id;
    title;
    status;
    createdAt;
    updatedAt;
    domainEvents = [];
    constructor(id, title, status, createdAt, updatedAt) {
        this.id = id;
        this.title = title;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static create(id, title, now = new Date()) {
        const todo = new Todo(id, title, "OPEN", now, now);
        todo.domainEvents.push(new TodoCreated_1.TodoCreated(id.value, title.value));
        return todo;
    }
    rename(newTitle, now = new Date()) {
        this.title = newTitle;
        this.updatedAt = now;
    }
    complete(now = new Date()) {
        if (this.status === "DONE")
            return;
        this.status = "DONE";
        this.updatedAt = now;
        this.domainEvents.push(new TodoCompleted_1.TodoCompleted(this.id.value));
    }
    toPrimitives() {
        return {
            id: this.id.value,
            title: this.title.value,
            status: this.status,
            createdAt: this.createdAt.toISOString(),
            updatedAt: this.updatedAt.toISOString(),
        };
    }
    pullDomainEvents() {
        const events = [...this.domainEvents];
        this.domainEvents = [];
        return events;
    }
    static rehydrate(p) {
        return new Todo(TodoId_1.TodoId.create(p.id), TodoTitle_1.TodoTitle.create(p.title), p.status, new Date(p.createdAt), new Date(p.updatedAt));
    }
}
exports.Todo = Todo;
