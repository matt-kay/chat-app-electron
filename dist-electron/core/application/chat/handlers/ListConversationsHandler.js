"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListConversationsHandler = void 0;
class ListConversationsHandler {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    async execute() {
        const convos = await this.repo.listConversations();
        return convos.map(c => c.toPrimitives());
    }
}
exports.ListConversationsHandler = ListConversationsHandler;
