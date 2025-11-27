import { IComparator } from './IComparator.js';
import { Shape } from '../entities/Shape.js';
import { Oval } from '../entities/Oval.js';
import { Tetrahedron } from '../entities/Tetrahedron.js';

export class FirstPointXComparator implements IComparator<Shape> {
  compare(a: Shape, b: Shape): number {
    const xA = this.getFirstX(a);
    const xB = this.getFirstX(b);
    return xA - xB;
  }

  private getFirstX(shape: Shape): number {
    if (shape instanceof Oval) {
      return shape.topLeft.x;
    }
    if (shape instanceof Tetrahedron) {
      return shape.vertex1.x;
    }
    return 0;
  }
}
