import { Shape } from './Shape.js';
import { Point } from './Point.js';
import { OvalValidator } from '../validators/OvalValidator.js';

export class Oval extends Shape {
  constructor(
    id: string,
    name: string,
    public topLeft: Point,
    public bottomRight: Point,
  ) {
    super(id, name);
  }

  updatePoints(topLeft: Point, bottomRight: Point): void {
    OvalValidator.validateOval(topLeft, bottomRight);
    this.topLeft = topLeft;
    this.bottomRight = bottomRight;
    this.notify();
  }

  updateTopLeft(topLeft: Point): void {
    this.updatePoints(topLeft, this.bottomRight);
  }

  updateBottomRight(bottomRight: Point): void {
    this.updatePoints(this.topLeft, bottomRight);
  }

  toString(): string {
    return `Oval[${this.id}](${this.topLeft.toString()}, ${this.bottomRight.toString()})`;
  }
}
