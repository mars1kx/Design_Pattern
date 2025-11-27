import { IComparator } from './IComparator.js';
import { Shape } from '../entities/Shape.js';

export class IdComparator implements IComparator<Shape> {
  compare(a: Shape, b: Shape): number {
    return a.id.localeCompare(b.id);
  }
}
