import { ShapeParser } from './parsers/ShapeParser.js';
import { OvalService } from './services/OvalService.js';
import { TetrahedronService } from './services/TetrahedronService.js';
import { Oval } from './entities/Oval.js';
import { Tetrahedron } from './entities/Tetrahedron.js';
import { logger } from './utils/logger.js';

function demonstrateOvals(): void {
  logger.info('=== OVAL DEMONSTRATION ===');

  try {
    const parser = new ShapeParser();
    const ovals = parser.parseShapesFromFile('data/ovals.txt', 'oval');
    const ovalService = new OvalService();

    ovals.forEach((shape) => {
      const oval = shape as Oval;
      logger.info(`\nProcessing: ${oval.toString()}`);

      try {
        const area = ovalService.calculateArea(oval);
        const perimeter = ovalService.calculatePerimeter(oval);
        const isCircle = ovalService.isCircle(oval);
        const isOval = ovalService.isOval(oval);

        logger.info(`Area: ${area.toFixed(4)}`);
        logger.info(`Perimeter: ${perimeter.toFixed(4)}`);
        logger.info(`Is Circle: ${isCircle}`);
        logger.info(`Is Valid Oval: ${isOval}`);

        const intersectsOnlyOne = ovalService.intersectsOnlyOneAxis(oval, 0);
        logger.info(`Intersects only one axis at distance 0: ${intersectsOnlyOne}`);
      } catch (error) {
        if (error instanceof Error) {
          logger.error(`Error processing oval: ${error.message}`);
        }
      }
    });
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Failed to process ovals: ${error.message}`);
    }
  }
}

function demonstrateTetrahedrons(): void {
  logger.info('\n=== TETRAHEDRON DEMONSTRATION ===');

  try {
    const parser = new ShapeParser();
    const tetrahedrons = parser.parseShapesFromFile('data/tetrahedrons.txt', 'tetrahedron');
    const tetrahedronService = new TetrahedronService();

    tetrahedrons.forEach((shape) => {
      const tetrahedron = shape as Tetrahedron;
      logger.info(`\nProcessing: ${tetrahedron.toString()}`);

      try {
        const volume = tetrahedronService.calculateVolume(tetrahedron);
        const surfaceArea = tetrahedronService.calculateSurfaceArea(tetrahedron);
        const isValid = tetrahedronService.isTetrahedron(tetrahedron);

        logger.info(`Volume: ${volume.toFixed(4)}`);
        logger.info(`Surface Area: ${surfaceArea.toFixed(4)}`);
        logger.info(`Is Valid Tetrahedron: ${isValid}`);

        const baseOnPlane = tetrahedronService.isBaseOnCoordinatePlane(tetrahedron);
        logger.info(`Base on XY plane: ${baseOnPlane.onXY}`);
        logger.info(`Base on XZ plane: ${baseOnPlane.onXZ}`);
        logger.info(`Base on YZ plane: ${baseOnPlane.onYZ}`);

        const volumeRatio = tetrahedronService.calculateVolumeRatioByPlane(
          tetrahedron,
          'xy',
          0,
        );
        logger.info(`Volume ratio (XY plane at z=0): ${volumeRatio.ratio.toFixed(4)}`);
        logger.info(`Smaller volume: ${volumeRatio.smaller.toFixed(4)}`);
        logger.info(`Larger volume: ${volumeRatio.larger.toFixed(4)}`);
      } catch (error) {
        if (error instanceof Error) {
          logger.error(`Error processing tetrahedron: ${error.message}`);
        }
      }
    });
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Failed to process tetrahedrons: ${error.message}`);
    }
  }
}

function main(): void {
  logger.info('Starting Shape Analysis Application');

  demonstrateOvals();
  demonstrateTetrahedrons();

  logger.info('\n=== APPLICATION FINISHED ===');
}

main();
