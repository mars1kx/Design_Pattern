import { CompositeSpecification } from './CompositeSpecification.js';
import { Shape } from '../entities/Shape.js';

export class IdSpecification extends CompositeSpecification<Shape> {
  constructor(private readonly id: string) {
    super();
  }

  isSatisfiedBy(shape: Shape): boolean {
    return shape.id === this.id;
  }
}
