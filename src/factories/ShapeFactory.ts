import { Shape } from '../entities/Shape.js';
import { DataValidator } from '../validators/DataValidator.js';

export abstract class ShapeFactory {
  protected abstract getRequiredDataLength(): number;

  protected abstract getShapeName(): string;

  protected abstract createShapeInstance(id: string, name: string, data: number[]): Shape;

  createShape(id: string, name: string, data: number[]): Shape {
    DataValidator.validateArrayLength(
      data,
      this.getRequiredDataLength(),
      this.getShapeName(),
    );

    return this.createShapeInstance(id, name, data);
  }
}
