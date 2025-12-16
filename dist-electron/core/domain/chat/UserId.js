"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserId = void 0;
class UserId {
    value;
    constructor(value) {
        this.value = value;
    }
    static create(value) {
        const v = value?.trim();
        if (!v)
            throw new Error("Invalid UserId");
        if (v.length > 64)
            throw new Error("UserId too long");
        return new UserId(v);
    }
}
exports.UserId = UserId;
