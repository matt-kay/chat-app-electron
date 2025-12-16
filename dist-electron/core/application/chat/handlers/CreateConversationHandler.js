"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateConversationHandler = void 0;
const Conversation_1 = require("../../../domain/chat/Conversation");
const ConversationId_1 = require("../../../domain/chat/ConversationId");
class CreateConversationHandler {
    repo;
    bus;
    constructor(repo, bus) {
        this.repo = repo;
        this.bus = bus;
    }
    async execute(cmd) {
        const convo = Conversation_1.Conversation.create(ConversationId_1.ConversationId.create(crypto.randomUUID()), cmd.title, new Date());
        await this.repo.saveConversation(convo);
        await this.bus.publish(convo.pullDomainEvents()); // none currently, but keeps pattern consistent
        return convo.toPrimitives();
    }
}
exports.CreateConversationHandler = CreateConversationHandler;
