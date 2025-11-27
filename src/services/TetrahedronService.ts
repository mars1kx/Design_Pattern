import { Tetrahedron } from '../entities/Tetrahedron.js';
import { Point } from '../entities/Point.js';
import { TetrahedronValidator } from '../validators/TetrahedronValidator.js';
import { EPSILON } from '../constants/shapes.js';

export class TetrahedronService {
  static calculateVolume(tetrahedron: Tetrahedron): number {
    const {
      vertex1: v1, vertex2: v2, vertex3: v3, vertex4: v4,
    } = tetrahedron;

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

    const volume = Math.abs(scalarTripleProduct) / 6;
    TetrahedronValidator.validateVolume(volume);

    return volume;
  }

  static calculateSurfaceArea(tetrahedron: Tetrahedron): number {
    const {
      vertex1: v1, vertex2: v2, vertex3: v3, vertex4: v4,
    } = tetrahedron;

    const area1 = TetrahedronService.calculateTriangleArea(v1, v2, v3);
    const area2 = TetrahedronService.calculateTriangleArea(v1, v2, v4);
    const area3 = TetrahedronService.calculateTriangleArea(v1, v3, v4);
    const area4 = TetrahedronService.calculateTriangleArea(v2, v3, v4);

    const surfaceArea = area1 + area2 + area3 + area4;
    TetrahedronValidator.validateSurfaceArea(surfaceArea);

    return surfaceArea;
  }

  private static calculateTriangleArea(p1: Point, p2: Point, p3: Point): number {
    const a = {
      x: p2.x - p1.x,
      y: p2.y - p1.y,
      z: p2.z - p1.z,
    };
    const b = {
      x: p3.x - p1.x,
      y: p3.y - p1.y,
      z: p3.z - p1.z,
    };

    const crossProduct = {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x,
    };

    const magnitude = Math.sqrt(
      crossProduct.x ** 2 + crossProduct.y ** 2 + crossProduct.z ** 2,
    );

    return magnitude / 2;
  }

  static isTetrahedron(tetrahedron: Tetrahedron): boolean {
    try {
      TetrahedronValidator.validateTetrahedron(
        tetrahedron.vertex1,
        tetrahedron.vertex2,
        tetrahedron.vertex3,
        tetrahedron.vertex4,
      );
      return true;
    } catch {
      return false;
    }
  }

  static isBaseOnCoordinatePlane(tetrahedron: Tetrahedron): {
    onXY: boolean;
    onXZ: boolean;
    onYZ: boolean;
  } {
    const {
      vertex1: v1, vertex2: v2, vertex3: v3, vertex4: v4,
    } = tetrahedron;

    const vertices = [v1, v2, v3, v4];

    const onXY = TetrahedronService.countPointsOnPlane(vertices, 'z') >= 3;
    const onXZ = TetrahedronService.countPointsOnPlane(vertices, 'y') >= 3;
    const onYZ = TetrahedronService.countPointsOnPlane(vertices, 'x') >= 3;

    return { onXY, onXZ, onYZ };
  }

  private static countPointsOnPlane(points: Point[], coordinate: 'x' | 'y' | 'z'): number {
    const values = points.map((p) => p[coordinate]);
    const uniqueValues = new Set<number>();

    values.forEach((val) => {
      let found = false;
      uniqueValues.forEach((uniqueVal) => {
        if (Math.abs(val - uniqueVal) < EPSILON) {
          found = true;
        }
      });
      if (!found) {
        uniqueValues.add(val);
      }
    });

    if (uniqueValues.size === 1) {
      return points.length;
    }

    const valueCounts = new Map<number, number>();
    values.forEach((val) => {
      let matchedKey: number | null = null;
      valueCounts.forEach((_count, key) => {
        if (Math.abs(val - key) < EPSILON) {
          matchedKey = key;
        }
      });

      if (matchedKey !== null) {
        valueCounts.set(matchedKey, (valueCounts.get(matchedKey) || 0) + 1);
      } else {
        valueCounts.set(val, 1);
      }
    });

    return Math.max(...Array.from(valueCounts.values()));
  }

  static calculateVolumeRatioByPlane(
    tetrahedron: Tetrahedron,
    plane: 'xy' | 'xz' | 'yz',
    planeOffset: number,
  ): { ratio: number; smaller: number; larger: number } {
    const totalVolume = TetrahedronService.calculateVolume(tetrahedron);
    const {
      vertex1: v1, vertex2: v2, vertex3: v3, vertex4: v4,
    } = tetrahedron;

    const vertices = [v1, v2, v3, v4];
    let coordinate: 'x' | 'y' | 'z';
    if (plane === 'xy') {
      coordinate = 'z';
    } else if (plane === 'xz') {
      coordinate = 'y';
    } else {
      coordinate = 'x';
    }

    const above = vertices.filter((v) => v[coordinate] > planeOffset);
    const below = vertices.filter((v) => v[coordinate] < planeOffset);

    if (above.length === 0 || below.length === 0) {
      return { ratio: 0, smaller: 0, larger: totalVolume };
    }

    if (above.length === 4 || below.length === 4) {
      return { ratio: 0, smaller: 0, larger: totalVolume };
    }

    const smaller = Math.min(above.length, below.length);
    const ratio = smaller === 1 ? 1 / 3 : 2 / 3;
    const smallerVolume = totalVolume * ratio;
    const largerVolume = totalVolume - smallerVolume;

    return {
      ratio: smallerVolume / largerVolume,
      smaller: smallerVolume,
      larger: largerVolume,
    };
  }
}
