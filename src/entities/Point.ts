export class Point {
  constructor(
    public readonly x: number,
    public readonly y: number,
    public readonly z: number = 0,
  ) {}

  toString(): string {
    if (this.z === 0) {
      return `Point(${this.x}, ${this.y})`;
    }
    return `Point(${this.x}, ${this.y}, ${this.z})`;
  }
}
