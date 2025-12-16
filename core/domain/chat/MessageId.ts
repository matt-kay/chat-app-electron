export class MessageId {
  private constructor(public readonly value: string) {}
  static create(value: string) {
    if (!value || value.trim().length < 8) throw new Error("Invalid MessageId");
    return new MessageId(value);
  }
}