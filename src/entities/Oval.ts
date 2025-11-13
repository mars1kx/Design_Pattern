import { Shape } from './Shape.js';
import { Point } from './Point.js';

export class Oval extends Shape {
  constructor(
    id: string,
    name: string,
    public readonly topLeft: Point,
    public readonly bottomRight: Point,
  ) {
    super(id, name);
  }

  toString(): string {
    return `Oval[${this.id}](${this.topLeft.toString()}, ${this.bottomRight.toString()})`;
  }
}
