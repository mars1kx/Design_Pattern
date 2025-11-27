import { Shape } from '../entities/Shape.js';
import { Warehouse } from '../warehouse/Warehouse.js';
import { ISpecification } from '../specifications/ISpecification.js';
import { IComparator } from '../comparators/IComparator.js';
import { logger } from '../utils/logger.js';

export class ShapeRepository {
  private shapes: Map<string, Shape> = new Map();

  private warehouse: Warehouse;

  constructor() {
    this.warehouse = Warehouse.getInstance();
  }

  add(shape: Shape): void {
    if (this.shapes.has(shape.id)) {
      throw new Error(`Shape with ID ${shape.id} already exists in repository`);
    }

    this.shapes.set(shape.id, shape);
    shape.attach(this.warehouse);
    this.warehouse.calculateAndStore(shape);
  }

  remove(shapeId: string): Shape | undefined {
    const shape = this.shapes.get(shapeId);
    if (shape) {
      shape.detach(this.warehouse);
      this.warehouse.removeMetrics(shapeId);
      this.shapes.delete(shapeId);
    }
    return shape;
  }

  getById(id: string): Shape | undefined {
    return this.shapes.get(id);
  }

  getAll(): Shape[] {
    return Array.from(this.shapes.values());
  }

  find(specification: ISpecification<Shape>): Shape[] {
    return this.getAll().filter((shape) => specification.isSatisfiedBy(shape));
  }

  sort(comparator: IComparator<Shape>): Shape[] {
    return this.getAll().sort((a, b) => comparator.compare(a, b));
  }

  count(): number {
    return this.shapes.size;
  }

  clear(): void {
    this.shapes.forEach((shape) => {
      shape.detach(this.warehouse);
      this.warehouse.removeMetrics(shape.id);
    });
    this.shapes.clear();
    logger.info('Repository cleared');
  }
}
