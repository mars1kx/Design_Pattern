import { ShapeFactory } from './ShapeFactory.js';
import { Tetrahedron } from '../entities/Tetrahedron.js';
import { Point } from '../entities/Point.js';
import { TetrahedronValidator } from '../validators/TetrahedronValidator.js';
import { TETRAHEDRON_POINTS_COUNT } from '../constants/shapes.js';

export class TetrahedronFactory extends ShapeFactory {
  protected getRequiredDataLength(): number {
    return TETRAHEDRON_POINTS_COUNT;
  }

  protected getShapeName(): string {
    return 'Tetrahedron';
  }

  protected createShapeInstance(id: string, name: string, data: number[]): Tetrahedron {
    const [x1, y1, z1, x2, y2, z2, x3, y3, z3, x4, y4, z4] = data;

    const vertex1 = new Point(x1, y1, z1);
    const vertex2 = new Point(x2, y2, z2);
    const vertex3 = new Point(x3, y3, z3);
    const vertex4 = new Point(x4, y4, z4);

    TetrahedronValidator.validateTetrahedron(vertex1, vertex2, vertex3, vertex4);

    return new Tetrahedron(id, name, vertex1, vertex2, vertex3, vertex4);
  }
}
