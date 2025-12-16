import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("chatApi", {
  listConversations: () => ipcRenderer.invoke("chat:listConversations"),
  createConversation: (title: string) => ipcRenderer.invoke("chat:createConversation", { title }),
  listMessages: (conversationId: string) => ipcRenderer.invoke("chat:listMessages", { conversationId }),
  sendMessage: (conversationId: string, senderId: string, text: string) =>
    ipcRenderer.invoke("chat:sendMessage", { conversationId, senderId, text }),
});