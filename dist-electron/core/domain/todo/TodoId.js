"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoId = void 0;
class TodoId {
    value;
    constructor(value) {
        this.value = value;
    }
    static create(value) {
        if (!value || value.trim().length < 8)
            throw new Error("Invalid TodoId");
        return new TodoId(value);
    }
}
exports.TodoId = TodoId;
