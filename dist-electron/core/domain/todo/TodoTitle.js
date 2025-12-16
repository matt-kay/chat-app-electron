"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoTitle = void 0;
class TodoTitle {
    value;
    constructor(value) {
        this.value = value;
    }
    static create(value) {
        const v = value?.trim();
        if (!v)
            throw new Error("Title cannot be empty");
        if (v.length > 120)
            throw new Error("Title too long");
        return new TodoTitle(v);
    }
}
exports.TodoTitle = TodoTitle;
