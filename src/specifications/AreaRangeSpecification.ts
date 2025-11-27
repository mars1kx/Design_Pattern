import { CompositeSpecification } from './CompositeSpecification.js';
import { Shape } from '../entities/Shape.js';
import { Oval } from '../entities/Oval.js';
import { OvalService } from '../services/OvalService.js';

export class AreaRangeSpecification extends CompositeSpecification<Shape> {
  constructor(
    private readonly minArea: number,
    private readonly maxArea: number,
  ) {
    super();
  }

  isSatisfiedBy(shape: Shape): boolean {
    if (!(shape instanceof Oval)) {
      return false;
    }

    const area = OvalService.calculateArea(shape);
    return area >= this.minArea && area <= this.maxArea;
  }
}
