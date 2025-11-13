import { OvalValidator } from '../../validators/OvalValidator';
import { Point } from '../../entities/Point';
import { InvalidShapeException } from '../../exceptions/InvalidShapeException';

describe('OvalValidator', () => {
  describe('validateOval', () => {
    it('should validate correct oval', () => {
      const topLeft = new Point(0, 4);
      const bottomRight = new Point(6, 0);

      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).not.toThrow();
    });

    it('should validate oval with negative coordinates', () => {
      const topLeft = new Point(-5, 5);
      const bottomRight = new Point(5, -5);

      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).not.toThrow();
    });

    it('should throw error when topLeft.x >= bottomRight.x', () => {
      const topLeft = new Point(6, 4);
      const bottomRight = new Point(0, 0);

      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).toThrow(InvalidShapeException);
      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).toThrow('topLeft.x');
    });

    it('should throw error when topLeft.y <= bottomRight.y', () => {
      const topLeft = new Point(0, 0);
      const bottomRight = new Point(6, 4);

      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).toThrow(InvalidShapeException);
      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).toThrow('topLeft.y');
    });

    it('should throw error when points have non-zero z coordinate', () => {
      const topLeft = new Point(0, 4, 1);
      const bottomRight = new Point(6, 0);

      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).toThrow(InvalidShapeException);
      expect(() => OvalValidator.validateOval(topLeft, bottomRight)).toThrow('XY plane');
    });
  });

  describe('validateArea', () => {
    it('should validate positive area', () => {
      expect(() => OvalValidator.validateArea(10)).not.toThrow();
      expect(() => OvalValidator.validateArea(0.1)).not.toThrow();
    });

    it('should validate zero area', () => {
      expect(() => OvalValidator.validateArea(0)).not.toThrow();
    });

    it('should throw error for negative area', () => {
      expect(() => OvalValidator.validateArea(-10)).toThrow(InvalidShapeException);
      expect(() => OvalValidator.validateArea(-10)).toThrow('Invalid area');
    });

    it('should throw error for infinite area', () => {
      expect(() => OvalValidator.validateArea(Infinity)).toThrow(InvalidShapeException);
    });
  });

  describe('validatePerimeter', () => {
    it('should validate positive perimeter', () => {
      expect(() => OvalValidator.validatePerimeter(10)).not.toThrow();
    });

    it('should throw error for negative perimeter', () => {
      expect(() => OvalValidator.validatePerimeter(-10)).toThrow(InvalidShapeException);
      expect(() => OvalValidator.validatePerimeter(-10)).toThrow('Invalid perimeter');
    });
  });
});
