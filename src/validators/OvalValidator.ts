import { Point } from '../entities/Point.js';
import { InvalidShapeException } from '../exceptions/InvalidShapeException.js';
import { EPSILON } from '../constants/shapes.js';

export class OvalValidator {
  static validateOval(topLeft: Point, bottomRight: Point): void {
    if (Math.abs(topLeft.z) > EPSILON || Math.abs(bottomRight.z) > EPSILON) {
      throw new InvalidShapeException('Oval points must be on the XY plane (z = 0)');
    }

    if (topLeft.x >= bottomRight.x) {
      throw new InvalidShapeException(
        `Invalid oval: topLeft.x (${topLeft.x}) must be less than bottomRight.x (${bottomRight.x})`,
      );
    }

    if (topLeft.y <= bottomRight.y) {
      throw new InvalidShapeException(
        `Invalid oval: topLeft.y (${topLeft.y}) must be greater than bottomRight.y (${bottomRight.y})`,
      );
    }
  }

  static validateArea(area: number): void {
    if (area < 0 || !Number.isFinite(area)) {
      throw new InvalidShapeException(`Invalid area value: ${area}`);
    }
  }

  static validatePerimeter(perimeter: number): void {
    if (perimeter < 0 || !Number.isFinite(perimeter)) {
      throw new InvalidShapeException(`Invalid perimeter value: ${perimeter}`);
    }
  }
}
