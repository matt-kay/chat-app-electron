"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendMessageCommand = void 0;
class SendMessageCommand {
    conversationId;
    senderId;
    text;
    constructor(conversationId, senderId, text) {
        this.conversationId = conversationId;
        this.senderId = senderId;
        this.text = text;
    }
}
exports.SendMessageCommand = SendMessageCommand;
