import { IComparator } from './IComparator.js';
import { Shape } from '../entities/Shape.js';
import { Oval } from '../entities/Oval.js';
import { Tetrahedron } from '../entities/Tetrahedron.js';

export class FirstPointYComparator implements IComparator<Shape> {
  compare(a: Shape, b: Shape): number {
    const yA = this.getFirstY(a);
    const yB = this.getFirstY(b);
    return yA - yB;
  }

  private getFirstY(shape: Shape): number {
    if (shape instanceof Oval) {
      return shape.topLeft.y;
    }
    if (shape instanceof Tetrahedron) {
      return shape.vertex1.y;
    }
    return 0;
  }
}
