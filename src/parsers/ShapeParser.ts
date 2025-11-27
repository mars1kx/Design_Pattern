import { Shape } from '../entities/Shape.js';
import { ShapeFactory } from '../factories/ShapeFactory.js';
import { OvalFactory } from '../factories/OvalFactory.js';
import { TetrahedronFactory } from '../factories/TetrahedronFactory.js';
import { FileParser } from './FileParser.js';
import { logger } from '../utils/logger.js';

export type ShapeType = 'oval' | 'tetrahedron';

export class ShapeParser {
  private readonly factories: Map<ShapeType, ShapeFactory>;

  constructor() {
    this.factories = new Map<ShapeType, ShapeFactory>([
      ['oval', new OvalFactory()],
      ['tetrahedron', new TetrahedronFactory()],
    ]);
  }

  parseShapesFromFile(filePath: string, shapeType: ShapeType): Shape[] {
    logger.info(`Parsing ${shapeType}s from file: ${filePath}`);

    const data = FileParser.parseFile(filePath);
    const factory = this.getFactory(shapeType);

    return this.createShapes(data, shapeType, factory);
  }

  private getFactory(shapeType: ShapeType): ShapeFactory {
    const factory = this.factories.get(shapeType);
    if (!factory) {
      throw new Error(`Unknown shape type: ${shapeType}`);
    }
    return factory;
  }

  private createShapes(
    data: number[][],
    shapeType: ShapeType,
    factory: ShapeFactory,
  ): Shape[] {
    const shapes: Shape[] = [];

    data.forEach((row, index) => {
      try {
        const id = this.generateId(shapeType, index);
        const name = this.generateName(shapeType, index);
        const shape = factory.createShape(id, name, row);

        shapes.push(shape);
        logger.info(`Created ${shape.toString()}`);
      } catch (error) {
        if (error instanceof Error) {
          logger.warn(`Row ${index + 1}: Failed to create shape - ${error.message}`);
        }
      }
    });

    logger.info(`Successfully created ${shapes.length} ${shapeType}(s)`);
    return shapes;
  }

  private generateId(shapeType: ShapeType, index: number): string {
    return `${shapeType}-${index + 1}`;
  }

  private generateName(shapeType: ShapeType, index: number): string {
    const capitalizedType = shapeType.charAt(0).toUpperCase() + shapeType.slice(1);
    return `${capitalizedType} ${index + 1}`;
  }
}
