"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageText = void 0;
class MessageText {
    value;
    constructor(value) {
        this.value = value;
    }
    static create(value) {
        const v = value?.trim();
        if (!v)
            throw new Error("Message cannot be empty");
        if (v.length > 2000)
            throw new Error("Message too long");
        return new MessageText(v);
    }
}
exports.MessageText = MessageText;
