import { CompositeSpecification } from './CompositeSpecification.js';
import { Shape } from '../entities/Shape.js';
import { Oval } from '../entities/Oval.js';
import { Tetrahedron } from '../entities/Tetrahedron.js';
import { Point } from '../entities/Point.js';

export class DistanceFromOriginSpecification extends CompositeSpecification<Shape> {
  constructor(
    private readonly minDistance: number,
    private readonly maxDistance: number,
  ) {
    super();
  }

  isSatisfiedBy(shape: Shape): boolean {
    let distance: number;

    if (shape instanceof Oval) {
      const centerX = (shape.topLeft.x + shape.bottomRight.x) / 2;
      const centerY = (shape.topLeft.y + shape.bottomRight.y) / 2;
      distance = Math.sqrt(centerX ** 2 + centerY ** 2);
    } else if (shape instanceof Tetrahedron) {
      const center = this.calculateCentroid(
        shape.vertex1,
        shape.vertex2,
        shape.vertex3,
        shape.vertex4,
      );
      distance = Math.sqrt(center.x ** 2 + center.y ** 2 + center.z ** 2);
    } else {
      return false;
    }

    return distance >= this.minDistance && distance <= this.maxDistance;
  }

  private calculateCentroid(p1: Point, p2: Point, p3: Point, p4: Point): Point {
    const x = (p1.x + p2.x + p3.x + p4.x) / 4;
    const y = (p1.y + p2.y + p3.y + p4.y) / 4;
    const z = (p1.z + p2.z + p3.z + p4.z) / 4;
    return new Point(x, y, z);
  }
}
