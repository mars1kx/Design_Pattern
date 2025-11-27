import { Oval } from '../entities/Oval.js';
import { OvalValidator } from '../validators/OvalValidator.js';
import { EPSILON } from '../constants/shapes.js';

export class OvalService {
  static calculateArea(oval: Oval): number {
    const semiMajorAxis = (oval.bottomRight.x - oval.topLeft.x) / 2;
    const semiMinorAxis = (oval.topLeft.y - oval.bottomRight.y) / 2;

    const area = Math.PI * semiMajorAxis * semiMinorAxis;
    OvalValidator.validateArea(area);

    return area;
  }

  static calculatePerimeter(oval: Oval): number {
    const a = (oval.bottomRight.x - oval.topLeft.x) / 2;
    const b = (oval.topLeft.y - oval.bottomRight.y) / 2;

    // Используем приближенную формулу Рамануджана для периметра эллипса
    const h = (a - b) ** 2 / (a + b) ** 2;
    const perimeter = Math.PI * (a + b) * (1 + (3 * h) / (10 + Math.sqrt(4 - 3 * h)));

    OvalValidator.validatePerimeter(perimeter);

    return perimeter;
  }

  static isCircle(oval: Oval): boolean {
    const width = oval.bottomRight.x - oval.topLeft.x;
    const height = oval.topLeft.y - oval.bottomRight.y;

    return Math.abs(width - height) < EPSILON;
  }

  static isOval(oval: Oval): boolean {
    try {
      OvalValidator.validateOval(oval.topLeft, oval.bottomRight);
      return true;
    } catch {
      return false;
    }
  }

  static intersectsXAxis(oval: Oval, distance: number): boolean {
    const centerY = (oval.topLeft.y + oval.bottomRight.y) / 2;
    const semiMinorAxis = (oval.topLeft.y - oval.bottomRight.y) / 2;

    return Math.abs(centerY - distance) < semiMinorAxis;
  }

  static intersectsYAxis(oval: Oval, distance: number): boolean {
    const centerX = (oval.topLeft.x + oval.bottomRight.x) / 2;
    const semiMajorAxis = (oval.bottomRight.x - oval.topLeft.x) / 2;

    return Math.abs(centerX - distance) < semiMajorAxis;
  }

  static intersectsOnlyOneAxis(oval: Oval, distance: number): boolean {
    const intersectsX = OvalService.intersectsXAxis(oval, distance);
    const intersectsY = OvalService.intersectsYAxis(oval, distance);

    return (intersectsX && !intersectsY) || (!intersectsX && intersectsY);
  }
}
