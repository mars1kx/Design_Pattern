import { IObserver } from '../patterns/IObserver.js';
import { Shape } from '../entities/Shape.js';
import { Oval } from '../entities/Oval.js';
import { Tetrahedron } from '../entities/Tetrahedron.js';
import { OvalService } from '../services/OvalService.js';
import { TetrahedronService } from '../services/TetrahedronService.js';
import { logger } from '../utils/logger.js';

export interface ShapeMetrics {
  area?: number;
  perimeter?: number;
  volume?: number;
  surfaceArea?: number;
}

export class Warehouse implements IObserver {
  private static instance: Warehouse;

  private metrics: Map<string, ShapeMetrics> = new Map();

  private constructor() {
    // Private constructor for Singleton pattern
  }

  static getInstance(): Warehouse {
    if (!Warehouse.instance) {
      Warehouse.instance = new Warehouse();
    }
    return Warehouse.instance;
  }

  update(shape: Shape): void {
    this.calculateAndStore(shape);
  }

  calculateAndStore(shape: Shape): void {
    const metrics: ShapeMetrics = {};

    if (shape instanceof Oval) {
      metrics.area = OvalService.calculateArea(shape);
      metrics.perimeter = OvalService.calculatePerimeter(shape);
    } else if (shape instanceof Tetrahedron) {
      metrics.volume = TetrahedronService.calculateVolume(shape);
      metrics.surfaceArea = TetrahedronService.calculateSurfaceArea(shape);
    }

    this.metrics.set(shape.id, metrics);
    logger.debug(`Stored metrics for ${shape.id}:`, metrics);
  }

  getMetrics(shapeId: string): ShapeMetrics | undefined {
    return this.metrics.get(shapeId);
  }

  getAllMetrics(): Map<string, ShapeMetrics> {
    return new Map(this.metrics);
  }

  removeMetrics(shapeId: string): void {
    this.metrics.delete(shapeId);
    logger.debug(`Removed metrics for ${shapeId}`);
  }

  clear(): void {
    this.metrics.clear();
    logger.info('Warehouse cleared');
  }
}
