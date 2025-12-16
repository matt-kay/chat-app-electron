"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetConversationMessagesHandler = void 0;
const ConversationId_1 = require("../../../domain/chat/ConversationId");
class GetConversationMessagesHandler {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute(conversationId) {
        const msgs = await this.repo.listMessages(ConversationId_1.ConversationId.create(conversationId));
        return msgs.map(m => m.toPrimitives());
    }
}
exports.GetConversationMessagesHandler = GetConversationMessagesHandler;
