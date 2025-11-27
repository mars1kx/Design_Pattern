import { ShapeParser } from './parsers/ShapeParser.js';
import { OvalService } from './services/OvalService.js';
import { TetrahedronService } from './services/TetrahedronService.js';
import { Oval } from './entities/Oval.js';
import { Tetrahedron } from './entities/Tetrahedron.js';
import { logger } from './utils/logger.js';

class Application {
  private readonly parser: ShapeParser;

  constructor() {
    this.parser = new ShapeParser();
  }

  run(): void {
    logger.info('Starting Shape Analysis Application');

    this.demonstrateOvals();
    this.demonstrateTetrahedrons();

    logger.info('\n=== APPLICATION FINISHED ===');
  }

  private demonstrateOvals(): void {
    logger.info('=== OVAL DEMONSTRATION ===');

    try {
      const ovals = this.parser.parseShapesFromFile('data/ovals.txt', 'oval');
      ovals.forEach((shape) => this.processOval(shape as Oval));
    } catch (error) {
      this.logError('Failed to process ovals', error);
    }
  }

  private demonstrateTetrahedrons(): void {
    logger.info('\n=== TETRAHEDRON DEMONSTRATION ===');

    try {
      const tetrahedrons = this.parser.parseShapesFromFile('data/tetrahedrons.txt', 'tetrahedron');
      tetrahedrons.forEach((shape) => this.processTetrahedron(shape as Tetrahedron));
    } catch (error) {
      this.logError('Failed to process tetrahedrons', error);
    }
  }

  private processOval(oval: Oval): void {
    logger.info(`\nProcessing: ${oval.toString()}`);

    try {
      const area = OvalService.calculateArea(oval);
      const perimeter = OvalService.calculatePerimeter(oval);
      const isCircle = OvalService.isCircle(oval);
      const isOval = OvalService.isOval(oval);
      const intersectsOnlyOne = OvalService.intersectsOnlyOneAxis(oval, 0);

      this.logOvalResults(area, perimeter, isCircle, isOval, intersectsOnlyOne);
    } catch (error) {
      this.logError('Error processing oval', error);
    }
  }

  private processTetrahedron(tetrahedron: Tetrahedron): void {
    logger.info(`\nProcessing: ${tetrahedron.toString()}`);

    try {
      const volume = TetrahedronService.calculateVolume(tetrahedron);
      const surfaceArea = TetrahedronService.calculateSurfaceArea(tetrahedron);
      const isValid = TetrahedronService.isTetrahedron(tetrahedron);
      const baseOnPlane = TetrahedronService.isBaseOnCoordinatePlane(tetrahedron);
      const volumeRatio = TetrahedronService.calculateVolumeRatioByPlane(tetrahedron, 'xy', 0);

      this.logTetrahedronResults(volume, surfaceArea, isValid, baseOnPlane, volumeRatio);
    } catch (error) {
      this.logError('Error processing tetrahedron', error);
    }
  }

  private logOvalResults(
    area: number,
    perimeter: number,
    isCircle: boolean,
    isOval: boolean,
    intersectsOnlyOne: boolean,
  ): void {
    logger.info(`Area: ${area.toFixed(4)}`);
    logger.info(`Perimeter: ${perimeter.toFixed(4)}`);
    logger.info(`Is Circle: ${isCircle}`);
    logger.info(`Is Valid Oval: ${isOval}`);
    logger.info(`Intersects only one axis at distance 0: ${intersectsOnlyOne}`);
  }

  private logTetrahedronResults(
    volume: number,
    surfaceArea: number,
    isValid: boolean,
    baseOnPlane: { onXY: boolean; onXZ: boolean; onYZ: boolean },
    volumeRatio: { ratio: number; smaller: number; larger: number },
  ): void {
    logger.info(`Volume: ${volume.toFixed(4)}`);
    logger.info(`Surface Area: ${surfaceArea.toFixed(4)}`);
    logger.info(`Is Valid Tetrahedron: ${isValid}`);
    logger.info(`Base on XY plane: ${baseOnPlane.onXY}`);
    logger.info(`Base on XZ plane: ${baseOnPlane.onXZ}`);
    logger.info(`Base on YZ plane: ${baseOnPlane.onYZ}`);
    logger.info(`Volume ratio (XY plane at z=0): ${volumeRatio.ratio.toFixed(4)}`);
    logger.info(`Smaller volume: ${volumeRatio.smaller.toFixed(4)}`);
    logger.info(`Larger volume: ${volumeRatio.larger.toFixed(4)}`);
  }

  private logError(message: string, error: unknown): void {
    if (error instanceof Error) {
      logger.error(`${message}: ${error.message}`);
    }
  }
}

function main(): void {
  const app = new Application();
  app.run();
}

main();
