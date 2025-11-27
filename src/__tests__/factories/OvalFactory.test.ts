import { OvalFactory } from '../../factories/OvalFactory';
import { Oval } from '../../entities/Oval';
import { ValidationException } from '../../exceptions/ValidationException';
import { InvalidShapeException } from '../../exceptions/InvalidShapeException';

describe('OvalFactory', () => {
  let factory: OvalFactory;

  beforeEach(() => {
    factory = new OvalFactory();
  });

  describe('createShape', () => {
    it('should create valid oval from correct data', () => {
      const data = [0, 4, 6, 0];
      const oval = factory.createShape('oval-1', 'Test Oval', data) as Oval;

      expect(oval).toBeInstanceOf(Oval);
      expect(oval.id).toBe('oval-1');
      expect(oval.name).toBe('Test Oval');
      expect(oval.topLeft.x).toBe(0);
      expect(oval.topLeft.y).toBe(4);
      expect(oval.bottomRight.x).toBe(6);
      expect(oval.bottomRight.y).toBe(0);
    });

    it('should create oval with negative coordinates', () => {
      const data = [-5, 5, 5, -5];
      const oval = factory.createShape('oval-2', 'Circle', data) as Oval;

      expect(oval).toBeInstanceOf(Oval);
      expect(oval.topLeft.x).toBe(-5);
      expect(oval.bottomRight.x).toBe(5);
    });

    it('should create oval with floating point coordinates', () => {
      const data = [1.5, 3.5, 4.5, 0.5];
      const oval = factory.createShape('oval-3', 'Small', data) as Oval;

      expect(oval).toBeInstanceOf(Oval);
      expect(oval.topLeft.x).toBeCloseTo(1.5);
      expect(oval.topLeft.y).toBeCloseTo(3.5);
    });

    it('should throw error for insufficient data', () => {
      const data = [1, 2];

      expect(() => factory.createShape('oval-4', 'Invalid', data)).toThrow(ValidationException);
      expect(() => factory.createShape('oval-4', 'Invalid', data)).toThrow('expected 4, got 2');
    });

    it('should throw error for too much data', () => {
      const data = [1, 2, 3, 4, 5];

      expect(() => factory.createShape('oval-5', 'Invalid', data)).toThrow(ValidationException);
      expect(() => factory.createShape('oval-5', 'Invalid', data)).toThrow('expected 4, got 5');
    });

    it('should throw error for invalid oval geometry', () => {
      const data = [6, 4, 0, 0];

      expect(() => factory.createShape('oval-6', 'Invalid', data)).toThrow(InvalidShapeException);
    });

    it('should throw error when topLeft.y <= bottomRight.y', () => {
      const data = [0, 0, 6, 4];

      expect(() => factory.createShape('oval-7', 'Invalid', data)).toThrow(InvalidShapeException);
    });
  });
});
