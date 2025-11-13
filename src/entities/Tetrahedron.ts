import { Shape } from './Shape.js';
import { Point } from './Point.js';

export class Tetrahedron extends Shape {
  constructor(
    id: string,
    name: string,
    public readonly vertex1: Point,
    public readonly vertex2: Point,
    public readonly vertex3: Point,
    public readonly vertex4: Point,
  ) {
    super(id, name);
  }

  toString(): string {
    return `Tetrahedron[${this.id}](${this.vertex1.toString()}, ${this.vertex2.toString()}, ${this.vertex3.toString()}, ${this.vertex4.toString()})`;
  }
}
