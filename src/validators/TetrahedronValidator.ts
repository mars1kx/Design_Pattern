import { Point } from '../entities/Point.js';
import { InvalidShapeException } from '../exceptions/InvalidShapeException.js';
import { EPSILON } from '../constants/shapes.js';

export class TetrahedronValidator {
  static validateTetrahedron(v1: Point, v2: Point, v3: Point, v4: Point): void {
    const volume = this.calculateVolume(v1, v2, v3, v4);

    if (Math.abs(volume) < EPSILON) {
      throw new InvalidShapeException('Points are coplanar, cannot form a tetrahedron');
    }
  }

  private static calculateVolume(v1: Point, v2: Point, v3: Point, v4: Point): number {
    const a = {
      x: v2.x - v1.x,
      y: v2.y - v1.y,
      z: v2.z - v1.z,
    };
    const b = {
      x: v3.x - v1.x,
      y: v3.y - v1.y,
      z: v3.z - v1.z,
    };
    const c = {
      x: v4.x - v1.x,
      y: v4.y - v1.y,
      z: v4.z - v1.z,
    };

    const scalarTripleProduct = a.x * (b.y * c.z - b.z * c.y)
      - a.y * (b.x * c.z - b.z * c.x)
      + a.z * (b.x * c.y - b.y * c.x);

    return Math.abs(scalarTripleProduct) / 6;
  }

  static validateVolume(volume: number): void {
    if (volume < 0 || !Number.isFinite(volume)) {
      throw new InvalidShapeException(`Invalid volume value: ${volume}`);
    }
  }

  static validateSurfaceArea(surfaceArea: number): void {
    if (surfaceArea < 0 || !Number.isFinite(surfaceArea)) {
      throw new InvalidShapeException(`Invalid surface area value: ${surfaceArea}`);
    }
  }
}
