import { Shape } from './Shape.js';
import { Point } from './Point.js';
import { TetrahedronValidator } from '../validators/TetrahedronValidator.js';

export class Tetrahedron extends Shape {
  constructor(
    id: string,
    name: string,
    public vertex1: Point,
    public vertex2: Point,
    public vertex3: Point,
    public vertex4: Point,
  ) {
    super(id, name);
  }

  updateVertices(v1: Point, v2: Point, v3: Point, v4: Point): void {
    TetrahedronValidator.validateTetrahedron(v1, v2, v3, v4);
    this.vertex1 = v1;
    this.vertex2 = v2;
    this.vertex3 = v3;
    this.vertex4 = v4;
    this.notify();
  }

  updateVertex1(vertex: Point): void {
    this.updateVertices(vertex, this.vertex2, this.vertex3, this.vertex4);
  }

  updateVertex2(vertex: Point): void {
    this.updateVertices(this.vertex1, vertex, this.vertex3, this.vertex4);
  }

  updateVertex3(vertex: Point): void {
    this.updateVertices(this.vertex1, this.vertex2, vertex, this.vertex4);
  }

  updateVertex4(vertex: Point): void {
    this.updateVertices(this.vertex1, this.vertex2, this.vertex3, vertex);
  }

  toString(): string {
    return `Tetrahedron[${this.id}](${this.vertex1.toString()}, ${this.vertex2.toString()}, ${this.vertex3.toString()}, ${this.vertex4.toString()})`;
  }
}
