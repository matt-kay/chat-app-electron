import { ipcMain } from "electron";
import { SqliteConnection } from "../../core/infrastructure/persistence/sqlite/SqliteConnection";
import { SqliteConversationRepository } from "../../core/infrastructure/persistence/sqlite/SqliteConversationRepository";
import { InMemoryEventBus } from "../../core/application/bus/InMemoryEventBus";

import { CreateConversationHandler } from "../../core/application/chat/handlers/CreateConversationHandler";
import { ListConversationsHandler } from "../../core/application/chat/handlers/ListConversationsHandler";
import { SendMessageHandler } from "../../core/application/chat/handlers/SendMessageHandler";
import { GetConversationMessagesHandler } from "../../core/application/chat/handlers/GetConversationMessagesHandler";

import { CreateConversationCommand } from "../../core/application/chat/commands/CreateConversationCommand";
import { SendMessageCommand } from "../../core/application/chat/commands/SendMessageCommand";

export function registerChatIpc() {
  const conn = new SqliteConnection();
  const repo = new SqliteConversationRepository(conn);
  const bus = new InMemoryEventBus();

  // Observer pattern: subscribe to domain events
  bus.subscribe("MessageSent", async (e) => {
    console.log("EVENT:", e);
  });

  const createConvo = new CreateConversationHandler(repo, bus);
  const listConvos = new ListConversationsHandler(repo);
  const sendMsg = new SendMessageHandler(repo, bus);
  const listMsgs = new GetConversationMessagesHandler(repo);

  ipcMain.handle("chat:listConversations", async () => listConvos.execute());

  ipcMain.handle("chat:createConversation", async (_evt, p: { title: string }) => {
    return createConvo.execute(new CreateConversationCommand(p.title));
  });

  ipcMain.handle("chat:listMessages", async (_evt, p: { conversationId: string }) => {
    return listMsgs.execute(p.conversationId);
  });

  ipcMain.handle("chat:sendMessage", async (_evt, p: { conversationId: string; senderId: string; text: string }) => {
    return sendMsg.execute(new SendMessageCommand(p.conversationId, p.senderId, p.text));
  });
}