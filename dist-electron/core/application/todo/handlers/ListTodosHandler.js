"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListTodosHandler = void 0;
class ListTodosHandler {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute() {
        const todos = await this.repo.list();
        return todos.map(t => t.toPrimitives());
    }
}
exports.ListTodosHandler = ListTodosHandler;
