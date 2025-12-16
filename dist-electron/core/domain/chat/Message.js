"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Message = void 0;
const MessageId_1 = require("./MessageId");
const ConversationId_1 = require("./ConversationId");
const UserId_1 = require("./UserId");
const MessageText_1 = require("./MessageText");
class Message {
    id;
    conversationId;
    senderId;
    text;
    createdAt;
    constructor(id, conversationId, senderId, text, createdAt) {
        this.id = id;
        this.conversationId = conversationId;
        this.senderId = senderId;
        this.text = text;
        this.createdAt = createdAt;
    }
    static create(params) {
        return new Message(params.id, params.conversationId, params.senderId, params.text, params.now ?? new Date());
    }
    toPrimitives() {
        return {
            id: this.id.value,
            conversationId: this.conversationId.value,
            senderId: this.senderId.value,
            text: this.text.value,
            createdAt: this.createdAt.toISOString(),
        };
    }
    static rehydrate(p) {
        return new Message(MessageId_1.MessageId.create(p.id), ConversationId_1.ConversationId.create(p.conversationId), UserId_1.UserId.create(p.senderId), MessageText_1.MessageText.create(p.text), new Date(p.createdAt));
    }
}
exports.Message = Message;
