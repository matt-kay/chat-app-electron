export class UserId {
  private constructor(public readonly value: string) {}
  static create(value: string) {
    const v = value?.trim();
    if (!v) throw new Error("Invalid UserId");
    if (v.length > 64) throw new Error("UserId too long");
    return new UserId(v);
  }
}