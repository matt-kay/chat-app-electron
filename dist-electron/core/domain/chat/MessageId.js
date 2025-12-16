"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageId = void 0;
class MessageId {
    value;
    constructor(value) {
        this.value = value;
    }
    static create(value) {
        if (!value || value.trim().length < 8)
            throw new Error("Invalid MessageId");
        return new MessageId(value);
    }
}
exports.MessageId = MessageId;
