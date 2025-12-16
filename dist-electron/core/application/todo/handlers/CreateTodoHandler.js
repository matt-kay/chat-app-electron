"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTodoHandler = void 0;
const Todo_1 = require("../../../domain/todo/Todo");
const TodoId_1 = require("../../../domain/todo/TodoId");
const TodoTitle_1 = require("../../../domain/todo/TodoTitle");
class CreateTodoHandler {
    repo;
    bus;
    constructor(repo, bus) {
        this.repo = repo;
        this.bus = bus;
    }
    async execute(cmd) {
        const id = TodoId_1.TodoId.create(crypto.randomUUID());
        const title = TodoTitle_1.TodoTitle.create(cmd.title);
        const todo = Todo_1.Todo.create(id, title, new Date());
        await this.repo.save(todo);
        await this.bus.publish(todo.pullDomainEvents());
        return todo.toPrimitives();
    }
}
exports.CreateTodoHandler = CreateTodoHandler;
