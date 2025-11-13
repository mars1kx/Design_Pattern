import { TetrahedronValidator } from '../../validators/TetrahedronValidator';
import { Point } from '../../entities/Point';
import { InvalidShapeException } from '../../exceptions/InvalidShapeException';

describe('TetrahedronValidator', () => {
  describe('validateTetrahedron', () => {
    it('should validate correct tetrahedron', () => {
      const v1 = new Point(0, 0, 0);
      const v2 = new Point(1, 0, 0);
      const v3 = new Point(0, 1, 0);
      const v4 = new Point(0, 0, 1);

      expect(() => TetrahedronValidator.validateTetrahedron(v1, v2, v3, v4)).not.toThrow();
    });

    it('should validate tetrahedron with negative coordinates', () => {
      const v1 = new Point(-1, -1, -1);
      const v2 = new Point(1, -1, -1);
      const v3 = new Point(-1, 1, -1);
      const v4 = new Point(-1, -1, 1);

      expect(() => TetrahedronValidator.validateTetrahedron(v1, v2, v3, v4)).not.toThrow();
    });

    it('should throw error for coplanar points', () => {
      const v1 = new Point(0, 0, 0);
      const v2 = new Point(1, 0, 0);
      const v3 = new Point(0, 1, 0);
      const v4 = new Point(1, 1, 0);

      expect(() => TetrahedronValidator.validateTetrahedron(v1, v2, v3, v4))
        .toThrow(InvalidShapeException);
      expect(() => TetrahedronValidator.validateTetrahedron(v1, v2, v3, v4))
        .toThrow('coplanar');
    });

    it('should throw error for collinear points', () => {
      const v1 = new Point(0, 0, 0);
      const v2 = new Point(1, 0, 0);
      const v3 = new Point(2, 0, 0);
      const v4 = new Point(3, 0, 0);

      expect(() => TetrahedronValidator.validateTetrahedron(v1, v2, v3, v4))
        .toThrow(InvalidShapeException);
    });
  });

  describe('validateVolume', () => {
    it('should validate positive volume', () => {
      expect(() => TetrahedronValidator.validateVolume(10)).not.toThrow();
      expect(() => TetrahedronValidator.validateVolume(0.1)).not.toThrow();
    });

    it('should validate zero volume', () => {
      expect(() => TetrahedronValidator.validateVolume(0)).not.toThrow();
    });

    it('should throw error for negative volume', () => {
      expect(() => TetrahedronValidator.validateVolume(-10)).toThrow(InvalidShapeException);
      expect(() => TetrahedronValidator.validateVolume(-10)).toThrow('Invalid volume');
    });

    it('should throw error for infinite volume', () => {
      expect(() => TetrahedronValidator.validateVolume(Infinity)).toThrow(InvalidShapeException);
    });
  });

  describe('validateSurfaceArea', () => {
    it('should validate positive surface area', () => {
      expect(() => TetrahedronValidator.validateSurfaceArea(10)).not.toThrow();
    });

    it('should throw error for negative surface area', () => {
      expect(() => TetrahedronValidator.validateSurfaceArea(-10)).toThrow(InvalidShapeException);
      expect(() => TetrahedronValidator.validateSurfaceArea(-10)).toThrow('Invalid surface area');
    });
  });
});
