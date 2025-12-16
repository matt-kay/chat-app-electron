"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendMessageHandler = void 0;
const ConversationId_1 = require("../../../domain/chat/ConversationId");
const Message_1 = require("../../../domain/chat/Message");
const MessageId_1 = require("../../../domain/chat/MessageId");
const UserId_1 = require("../../../domain/chat/UserId");
const MessageText_1 = require("../../../domain/chat/MessageText");
class SendMessageHandler {
    repo;
    bus;
    constructor(repo, bus) {
        this.repo = repo;
        this.bus = bus;
    }
    async execute(cmd) {
        const convoId = ConversationId_1.ConversationId.create(cmd.conversationId);
        const convo = await this.repo.findConversationById(convoId);
        if (!convo)
            throw new Error("Conversation not found");
        const msg = Message_1.Message.create({
            id: MessageId_1.MessageId.create(crypto.randomUUID()),
            conversationId: convoId,
            senderId: UserId_1.UserId.create(cmd.senderId),
            text: MessageText_1.MessageText.create(cmd.text),
            now: new Date(),
        });
        convo.sendMessage(msg, new Date());
        await this.repo.saveMessage(msg);
        await this.repo.saveConversation(convo);
        await this.bus.publish(convo.pullDomainEvents());
        return msg.toPrimitives();
    }
}
exports.SendMessageHandler = SendMessageHandler;
