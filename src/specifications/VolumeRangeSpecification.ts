import { CompositeSpecification } from './CompositeSpecification.js';
import { Shape } from '../entities/Shape.js';
import { Tetrahedron } from '../entities/Tetrahedron.js';
import { TetrahedronService } from '../services/TetrahedronService.js';

export class VolumeRangeSpecification extends CompositeSpecification<Shape> {
  constructor(
    private readonly minVolume: number,
    private readonly maxVolume: number,
  ) {
    super();
  }

  isSatisfiedBy(shape: Shape): boolean {
    if (!(shape instanceof Tetrahedron)) {
      return false;
    }

    const volume = TetrahedronService.calculateVolume(shape);
    return volume >= this.minVolume && volume <= this.maxVolume;
  }
}
