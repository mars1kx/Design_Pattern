import { Shape } from '../entities/Shape.js';
import { OvalFactory } from '../factories/OvalFactory.js';
import { TetrahedronFactory } from '../factories/TetrahedronFactory.js';
import { FileParser } from './FileParser.js';
import { logger } from '../utils/logger.js';

export type ShapeType = 'oval' | 'tetrahedron';

export class ShapeParser {
  private ovalFactory = new OvalFactory();

  private tetrahedronFactory = new TetrahedronFactory();

  parseShapesFromFile(filePath: string, shapeType: ShapeType): Shape[] {
    logger.info(`Parsing ${shapeType}s from file: ${filePath}`);

    const data = FileParser.parseFile(filePath);
    const shapes: Shape[] = [];

    data.forEach((row, index) => {
      try {
        const id = `${shapeType}-${index + 1}`;
        const name = `${shapeType.charAt(0).toUpperCase() + shapeType.slice(1)} ${index + 1}`;

        let shape: Shape;

        if (shapeType === 'oval') {
          shape = this.ovalFactory.createShape(id, name, row);
        } else {
          shape = this.tetrahedronFactory.createShape(id, name, row);
        }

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
}
