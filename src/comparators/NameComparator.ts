import { IComparator } from './IComparator.js';
import { Shape } from '../entities/Shape.js';

export class NameComparator implements IComparator<Shape> {
  compare(a: Shape, b: Shape): number {
    return a.name.localeCompare(b.name);
  }
}
