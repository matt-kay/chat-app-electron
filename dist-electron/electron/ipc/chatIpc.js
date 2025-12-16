"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerChatIpc = registerChatIpc;
const electron_1 = require("electron");
const SqliteConnection_1 = require("../../core/infrastructure/persistence/sqlite/SqliteConnection");
const SqliteConversationRepository_1 = require("../../core/infrastructure/persistence/sqlite/SqliteConversationRepository");
const InMemoryEventBus_1 = require("../../core/application/bus/InMemoryEventBus");
const CreateConversationHandler_1 = require("../../core/application/chat/handlers/CreateConversationHandler");
const ListConversationsHandler_1 = require("../../core/application/chat/handlers/ListConversationsHandler");
const SendMessageHandler_1 = require("../../core/application/chat/handlers/SendMessageHandler");
const GetConversationMessagesHandler_1 = require("../../core/application/chat/handlers/GetConversationMessagesHandler");
const CreateConversationCommand_1 = require("../../core/application/chat/commands/CreateConversationCommand");
const SendMessageCommand_1 = require("../../core/application/chat/commands/SendMessageCommand");
function registerChatIpc() {
    const conn = new SqliteConnection_1.SqliteConnection();
    const repo = new SqliteConversationRepository_1.SqliteConversationRepository(conn);
    const bus = new InMemoryEventBus_1.InMemoryEventBus();
    // Observer pattern: subscribe to domain events
    bus.subscribe("MessageSent", async (e) => {
        console.log("EVENT:", e);
    });
    const createConvo = new CreateConversationHandler_1.CreateConversationHandler(repo, bus);
    const listConvos = new ListConversationsHandler_1.ListConversationsHandler(repo);
    const sendMsg = new SendMessageHandler_1.SendMessageHandler(repo, bus);
    const listMsgs = new GetConversationMessagesHandler_1.GetConversationMessagesHandler(repo);
    electron_1.ipcMain.handle("chat:listConversations", async () => listConvos.execute());
    electron_1.ipcMain.handle("chat:createConversation", async (_evt, p) => {
        return createConvo.execute(new CreateConversationCommand_1.CreateConversationCommand(p.title));
    });
    electron_1.ipcMain.handle("chat:listMessages", async (_evt, p) => {
        return listMsgs.execute(p.conversationId);
    });
    electron_1.ipcMain.handle("chat:sendMessage", async (_evt, p) => {
        return sendMsg.execute(new SendMessageCommand_1.SendMessageCommand(p.conversationId, p.senderId, p.text));
    });
}
