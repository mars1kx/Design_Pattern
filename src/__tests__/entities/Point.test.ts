import { Point } from '../../entities/Point';

describe('Point', () => {
  describe('constructor', () => {
    it('should create a 2D point with z = 0', () => {
      const point = new Point(1, 2);

      expect(point.x).toBe(1);
      expect(point.y).toBe(2);
      expect(point.z).toBe(0);
    });

    it('should create a 3D point', () => {
      const point = new Point(1, 2, 3);

      expect(point.x).toBe(1);
      expect(point.y).toBe(2);
      expect(point.z).toBe(3);
    });

    it('should handle negative coordinates', () => {
      const point = new Point(-5, -10, -15);

      expect(point.x).toBe(-5);
      expect(point.y).toBe(-10);
      expect(point.z).toBe(-15);
    });

    it('should handle floating point coordinates', () => {
      const point = new Point(1.5, 2.7, 3.9);

      expect(point.x).toBeCloseTo(1.5);
      expect(point.y).toBeCloseTo(2.7);
      expect(point.z).toBeCloseTo(3.9);
    });
  });

  describe('toString', () => {
    it('should return string representation for 2D point', () => {
      const point = new Point(1, 2);

      expect(point.toString()).toBe('Point(1, 2)');
    });

    it('should return string representation for 3D point', () => {
      const point = new Point(1, 2, 3);

      expect(point.toString()).toBe('Point(1, 2, 3)');
    });

    it('should handle negative coordinates in string', () => {
      const point = new Point(-1, -2, -3);

      expect(point.toString()).toBe('Point(-1, -2, -3)');
      expect(point.toString()).toContain('-1');
      expect(point.toString()).toContain('-2');
    });
  });
});
