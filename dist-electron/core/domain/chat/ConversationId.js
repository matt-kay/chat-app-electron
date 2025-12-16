"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConversationId = void 0;
class ConversationId {
    value;
    constructor(value) {
        this.value = value;
    }
    static create(value) {
        if (!value || value.trim().length < 8)
            throw new Error("Invalid ConversationId");
        return new ConversationId(value);
    }
}
exports.ConversationId = ConversationId;
