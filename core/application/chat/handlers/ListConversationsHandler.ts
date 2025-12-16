import { IConversationRepository } from "../../../domain/chat/IConversationRepository";

export class ListConversationsHandler {
  constructor(private repo: IConversationRepository) {}
  async execute() {
    const convos = await this.repo.listConversations();
    return convos.map(c => c.toPrimitives());
  }
}