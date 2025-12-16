"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerTodoIpc = registerTodoIpc;
const electron_1 = require("electron");
const SqliteConnection_1 = require("../../core/infrastructure/persistence/sqlite/SqliteConnection");
const SqliteTodoRepository_1 = require("../../core/infrastructure/persistence/sqlite/SqliteTodoRepository");
const InMemoryEventBus_1 = require("../../core/application/bus/InMemoryEventBus");
const CreateTodoHandler_1 = require("../../core/application/todo/handlers/CreateTodoHandler");
const ListTodosHandler_1 = require("../../core/application/todo/handlers/ListTodosHandler");
const CreateTodoCommand_1 = require("../../core/application/todo/commands/CreateTodoCommand");
const TodoId_1 = require("../../core/domain/todo/TodoId");
function registerTodoIpc() {
    const conn = new SqliteConnection_1.SqliteConnection();
    const repo = new SqliteTodoRepository_1.SqliteTodoRepository(conn);
    const bus = new InMemoryEventBus_1.InMemoryEventBus();
    // Example subscription (Observer)
    bus.subscribe("TodoCreated", async (e) => {
        // plug analytics/logging here later
        console.log("EVENT:", e);
    });
    const createHandler = new CreateTodoHandler_1.CreateTodoHandler(repo, bus);
    const listHandler = new ListTodosHandler_1.ListTodosHandler(repo);
    electron_1.ipcMain.handle("todo:list", async () => listHandler.execute());
    electron_1.ipcMain.handle("todo:create", async (_evt, payload) => {
        return createHandler.execute(new CreateTodoCommand_1.CreateTodoCommand(payload.title));
    });
    electron_1.ipcMain.handle("todo:complete", async (_evt, payload) => {
        const todo = await repo.findById(TodoId_1.TodoId.create(payload.id));
        if (!todo)
            throw new Error("Todo not found");
        todo.complete(new Date());
        await repo.save(todo);
        await bus.publish(todo.pullDomainEvents());
    });
    electron_1.ipcMain.handle("todo:remove", async (_evt, payload) => {
        await repo.delete(TodoId_1.TodoId.create(payload.id));
    });
}
