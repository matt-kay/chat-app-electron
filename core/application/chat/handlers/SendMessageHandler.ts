import { IConversationRepository } from "../../../domain/chat/IConversationRepository";
import { DomainEventBus } from "../../bus/DomainEventBus";
import { ConversationId } from "../../../domain/chat/ConversationId";
import { Message } from "../../../domain/chat/Message";
import { MessageId } from "../../../domain/chat/MessageId";
import { UserId } from "../../../domain/chat/UserId";
import { MessageText } from "../../../domain/chat/MessageText";
import { SendMessageCommand } from "../commands/SendMessageCommand";

export class SendMessageHandler {
  constructor(private repo: IConversationRepository, private bus: DomainEventBus) {}

  async execute(cmd: SendMessageCommand) {
    const convoId = ConversationId.create(cmd.conversationId);
    const convo = await this.repo.findConversationById(convoId);
    if (!convo) throw new Error("Conversation not found");

    const msg = Message.create({
      id: MessageId.create(crypto.randomUUID()),
      conversationId: convoId,
      senderId: UserId.create(cmd.senderId),
      text: MessageText.create(cmd.text),
      now: new Date(),
    });

    convo.sendMessage(msg, new Date());
    await this.repo.saveMessage(msg);
    await this.repo.saveConversation(convo);

    await this.bus.publish(convo.pullDomainEvents());
    return msg.toPrimitives();
  }
}