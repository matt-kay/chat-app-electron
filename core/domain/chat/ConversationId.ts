export class ConversationId {
  private constructor(public readonly value: string) {}
  static create(value: string) {
    if (!value || value.trim().length < 8) throw new Error("Invalid ConversationId");
    return new ConversationId(value);
  }
}