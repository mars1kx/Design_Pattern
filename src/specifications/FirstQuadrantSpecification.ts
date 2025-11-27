import { CompositeSpecification } from './CompositeSpecification.js';
import { Shape } from '../entities/Shape.js';
import { Oval } from '../entities/Oval.js';
import { Tetrahedron } from '../entities/Tetrahedron.js';
import { Point } from '../entities/Point.js';

export class FirstQuadrantSpecification extends CompositeSpecification<Shape> {
  isSatisfiedBy(shape: Shape): boolean {
    if (shape instanceof Oval) {
      return this.isOvalInFirstQuadrant(shape);
    }
    if (shape instanceof Tetrahedron) {
      return this.isTetrahedronInFirstQuadrant(shape);
    }
    return false;
  }

  private isOvalInFirstQuadrant(oval: Oval): boolean {
    return this.isPointInFirstQuadrant(oval.topLeft)
      && this.isPointInFirstQuadrant(oval.bottomRight);
  }

  private isTetrahedronInFirstQuadrant(tetrahedron: Tetrahedron): boolean {
    return this.isPoint3DInFirstOctant(tetrahedron.vertex1)
      && this.isPoint3DInFirstOctant(tetrahedron.vertex2)
      && this.isPoint3DInFirstOctant(tetrahedron.vertex3)
      && this.isPoint3DInFirstOctant(tetrahedron.vertex4);
  }

  private isPointInFirstQuadrant(point: Point): boolean {
    return point.x >= 0 && point.y >= 0;
  }

  private isPoint3DInFirstOctant(point: Point): boolean {
    return point.x >= 0 && point.y >= 0 && point.z >= 0;
  }
}
