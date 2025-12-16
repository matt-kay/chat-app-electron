export class MessageText {
  private constructor(public readonly value: string) {}
  static create(value: string) {
    const v = value?.trim();
    if (!v) throw new Error("Message cannot be empty");
    if (v.length > 2000) throw new Error("Message too long");
    return new MessageText(v);
  }
}