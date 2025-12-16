"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageSent = void 0;
class MessageSent {
    conversationId;
    messageId;
    senderId;
    name = "MessageSent";
    occurredAt = new Date();
    constructor(conversationId, messageId, senderId) {
        this.conversationId = conversationId;
        this.messageId = messageId;
        this.senderId = senderId;
    }
}
exports.MessageSent = MessageSent;
