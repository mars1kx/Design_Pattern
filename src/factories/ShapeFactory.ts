import { Shape } from '../entities/Shape.js';

export abstract class ShapeFactory {
  abstract createShape(id: string, name: string, data: number[]): Shape;

  protected generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
