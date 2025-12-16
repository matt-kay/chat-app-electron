"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Conversation = void 0;
const ConversationId_1 = require("./ConversationId");
const MessageSent_1 = require("./events/MessageSent");
class Conversation {
    id;
    title;
    createdAt;
    updatedAt;
    domainEvents = [];
    constructor(id, title, createdAt, updatedAt) {
        this.id = id;
        this.title = title;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }
    static create(id, title, now = new Date()) {
        const t = title?.trim();
        if (!t)
            throw new Error("Conversation title cannot be empty");
        if (t.length > 80)
            throw new Error("Conversation title too long");
        return new Conversation(id, t, now, now);
    }
    sendMessage(message, now = new Date()) {
        // (invariants could go here: max rate, blocked users, etc.)
        this.updatedAt = now;
        this.domainEvents.push(new MessageSent_1.MessageSent(this.id.value, message.id.value, message.senderId.value));
    }
    toPrimitives() {
        return {
            id: this.id.value,
            title: this.title,
            createdAt: this.createdAt.toISOString(),
            updatedAt: this.updatedAt.toISOString(),
        };
    }
    pullDomainEvents() {
        const events = [...this.domainEvents];
        this.domainEvents = [];
        return events;
    }
    static rehydrate(p) {
        return new Conversation(ConversationId_1.ConversationId.create(p.id), p.title, new Date(p.createdAt), new Date(p.updatedAt));
    }
}
exports.Conversation = Conversation;
