"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryEventBus = void 0;
class InMemoryEventBus {
    handlers = new Map();
    subscribe(eventName, handler) {
        const list = this.handlers.get(eventName) ?? [];
        list.push(handler);
        this.handlers.set(eventName, list);
    }
    async publish(events) {
        for (const e of events) {
            const list = this.handlers.get(e.name) ?? [];
            for (const h of list)
                await h(e);
        }
    }
}
exports.InMemoryEventBus = InMemoryEventBus;
