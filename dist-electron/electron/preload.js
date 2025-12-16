"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld("chatApi", {
    listConversations: () => electron_1.ipcRenderer.invoke("chat:listConversations"),
    createConversation: (title) => electron_1.ipcRenderer.invoke("chat:createConversation", { title }),
    listMessages: (conversationId) => electron_1.ipcRenderer.invoke("chat:listMessages", { conversationId }),
    sendMessage: (conversationId, senderId, text) => electron_1.ipcRenderer.invoke("chat:sendMessage", { conversationId, senderId, text }),
});
