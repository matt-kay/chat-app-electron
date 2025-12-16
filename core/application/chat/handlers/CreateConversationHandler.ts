import { IConversationRepository } from "../../../domain/chat/IConversationRepository";
import { DomainEventBus } from "../../bus/DomainEventBus";
import { Conversation } from "../../../domain/chat/Conversation";
import { ConversationId } from "../../../domain/chat/ConversationId";
import { CreateConversationCommand } from "../commands/CreateConversationCommand";

export class CreateConversationHandler {
  constructor(private repo: IConversationRepository, private bus: DomainEventBus) {}

  async execute(cmd: CreateConversationCommand) {
    const convo = Conversation.create(ConversationId.create(crypto.randomUUID()), cmd.title, new Date());
    await this.repo.saveConversation(convo);
    await this.bus.publish(convo.pullDomainEvents()); // none currently, but keeps pattern consistent
    return convo.toPrimitives();
  }
}