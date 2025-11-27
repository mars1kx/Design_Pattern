import { CompositeSpecification } from './CompositeSpecification.js';
import { Shape } from '../entities/Shape.js';

export class NameSpecification extends CompositeSpecification<Shape> {
  constructor(private readonly name: string) {
    super();
  }

  isSatisfiedBy(shape: Shape): boolean {
    return shape.name === this.name;
  }
}
