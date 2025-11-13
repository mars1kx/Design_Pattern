import { ShapeFactory } from './ShapeFactory.js';
import { Oval } from '../entities/Oval.js';
import { Point } from '../entities/Point.js';
import { OvalValidator } from '../validators/OvalValidator.js';
import { DataValidator } from '../validators/DataValidator.js';
import { OVAL_POINTS_COUNT } from '../constants/shapes.js';

export class OvalFactory extends ShapeFactory {
  createShape(id: string, name: string, data: number[]): Oval {
    DataValidator.validateArrayLength(data, OVAL_POINTS_COUNT, 'Oval');

    const [x1, y1, x2, y2] = data;

    const topLeft = new Point(x1, y1, 0);
    const bottomRight = new Point(x2, y2, 0);

    OvalValidator.validateOval(topLeft, bottomRight);

    return new Oval(id, name, topLeft, bottomRight);
  }
}
