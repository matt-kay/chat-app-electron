export type ConversationDTO = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
};

export type MessageDTO = {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
};

declare global {
  interface Window {
    chatApi: {
      listConversations(): Promise<ConversationDTO[]>;
      createConversation(title: string): Promise<ConversationDTO>;
      listMessages(conversationId: string): Promise<MessageDTO[]>;
      sendMessage(conversationId: string, senderId: string, text: string): Promise<MessageDTO>;
    };
  }
}
export {};
