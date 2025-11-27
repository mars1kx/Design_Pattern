import { TetrahedronFactory } from '../../factories/TetrahedronFactory';
import { Tetrahedron } from '../../entities/Tetrahedron';
import { ValidationException } from '../../exceptions/ValidationException';
import { InvalidShapeException } from '../../exceptions/InvalidShapeException';

describe('TetrahedronFactory', () => {
  let factory: TetrahedronFactory;

  beforeEach(() => {
    factory = new TetrahedronFactory();
  });

  describe('createShape', () => {
    it('should create valid tetrahedron from correct data', () => {
      const data = [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1];
      const tetrahedron = factory.createShape('tetra-1', 'Unit Tetrahedron', data) as Tetrahedron;

      expect(tetrahedron).toBeInstanceOf(Tetrahedron);
      expect(tetrahedron.id).toBe('tetra-1');
      expect(tetrahedron.name).toBe('Unit Tetrahedron');
      expect(tetrahedron.vertex1.x).toBe(0);
      expect(tetrahedron.vertex1.y).toBe(0);
      expect(tetrahedron.vertex1.z).toBe(0);
      expect(tetrahedron.vertex4.z).toBe(1);
    });

    it('should create tetrahedron with negative coordinates', () => {
      const data = [-1, -1, -1, 1, -1, -1, -1, 1, -1, -1, -1, 1];
      const tetrahedron = factory.createShape('tetra-2', 'Negative', data) as Tetrahedron;

      expect(tetrahedron).toBeInstanceOf(Tetrahedron);
      expect(tetrahedron.vertex1.x).toBe(-1);
      expect(tetrahedron.vertex2.x).toBe(1);
    });

    it('should create tetrahedron with floating point coordinates', () => {
      const data = [0.5, 0.5, 0.5, 1.5, 0.5, 0.5, 0.5, 1.5, 0.5, 0.5, 0.5, 1.5];
      const tetrahedron = factory.createShape('tetra-3', 'Float', data) as Tetrahedron;

      expect(tetrahedron).toBeInstanceOf(Tetrahedron);
      expect(tetrahedron.vertex1.x).toBeCloseTo(0.5);
    });

    it('should throw error for insufficient data', () => {
      const data = [0, 0, 0, 1, 0, 0, 0];

      expect(() => factory.createShape('tetra-4', 'Invalid', data)).toThrow(ValidationException);
      expect(() => factory.createShape('tetra-4', 'Invalid', data)).toThrow('expected 12, got 7');
    });

    it('should throw error for too much data', () => {
      const data = [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 2, 2, 2];

      expect(() => factory.createShape('tetra-5', 'Invalid', data)).toThrow(ValidationException);
      expect(() => factory.createShape('tetra-5', 'Invalid', data)).toThrow('expected 12, got 15');
    });

    it('should throw error for coplanar points', () => {
      const data = [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0];

      expect(() => factory.createShape('tetra-6', 'Invalid', data)).toThrow(InvalidShapeException);
      expect(() => factory.createShape('tetra-6', 'Invalid', data)).toThrow('coplanar');
    });

    it('should throw error for collinear points', () => {
      const data = [0, 0, 0, 1, 0, 0, 2, 0, 0, 3, 0, 0];

      expect(() => factory.createShape('tetra-7', 'Invalid', data)).toThrow(InvalidShapeException);
    });
  });
});
