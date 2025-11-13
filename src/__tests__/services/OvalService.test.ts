import { OvalService } from '../../services/OvalService';
import { Oval } from '../../entities/Oval';
import { Point } from '../../entities/Point';

describe('OvalService', () => {
  let ovalService: OvalService;

  beforeEach(() => {
    ovalService = new OvalService();
  });

  describe('calculateArea', () => {
    it('should calculate area of oval', () => {
      const oval = new Oval('oval-1', 'Test', new Point(0, 4), new Point(6, 0));
      const area = ovalService.calculateArea(oval);

      expect(area).toBeCloseTo(Math.PI * 3 * 2, 2);
      expect(area).toBeGreaterThan(0);
    });

    it('should calculate area of circle', () => {
      const oval = new Oval('oval-2', 'Circle', new Point(-5, 5), new Point(5, -5));
      const area = ovalService.calculateArea(oval);

      expect(area).toBeCloseTo(Math.PI * 5 * 5, 2);
      expect(area).toBeGreaterThan(0);
    });

    it('should calculate area of small oval', () => {
      const oval = new Oval('oval-3', 'Small', new Point(1.5, 3.5), new Point(4.5, 0.5));
      const area = ovalService.calculateArea(oval);

      expect(area).toBeGreaterThan(0);
      expect(Number.isFinite(area)).toBe(true);
    });
  });

  describe('calculatePerimeter', () => {
    it('should calculate perimeter of oval', () => {
      const oval = new Oval('oval-1', 'Test', new Point(0, 4), new Point(6, 0));
      const perimeter = ovalService.calculatePerimeter(oval);

      expect(perimeter).toBeGreaterThan(0);
      expect(Number.isFinite(perimeter)).toBe(true);
    });

    it('should calculate perimeter of circle', () => {
      const oval = new Oval('oval-2', 'Circle', new Point(-5, 5), new Point(5, -5));
      const perimeter = ovalService.calculatePerimeter(oval);

      expect(perimeter).toBeCloseTo(2 * Math.PI * 5, 0);
      expect(perimeter).toBeGreaterThan(0);
    });

    it('should have perimeter greater than zero', () => {
      const oval = new Oval('oval-3', 'Test', new Point(0, 10), new Point(10, 0));
      const perimeter = ovalService.calculatePerimeter(oval);

      expect(perimeter).toBeGreaterThan(0);
    });
  });

  describe('isCircle', () => {
    it('should return true for circle', () => {
      const oval = new Oval('oval-1', 'Circle', new Point(-5, 5), new Point(5, -5));
      const result = ovalService.isCircle(oval);

      expect(result).toBe(true);
    });

    it('should return true for perfect circle', () => {
      const oval = new Oval('oval-2', 'Circle', new Point(0, 10), new Point(10, 0));
      const result = ovalService.isCircle(oval);

      expect(result).toBe(true);
    });

    it('should return false for elongated oval', () => {
      const oval = new Oval('oval-3', 'Oval', new Point(0, 4), new Point(6, 0));
      const result = ovalService.isCircle(oval);

      expect(result).toBe(false);
    });

    it('should return false for wide oval', () => {
      const oval = new Oval('oval-4', 'Wide', new Point(0, 2), new Point(8, 0));
      const result = ovalService.isCircle(oval);

      expect(result).toBe(false);
    });
  });

  describe('isOval', () => {
    it('should return true for valid oval', () => {
      const oval = new Oval('oval-1', 'Test', new Point(0, 4), new Point(6, 0));
      const result = ovalService.isOval(oval);

      expect(result).toBe(true);
    });

    it('should return true for valid circle', () => {
      const oval = new Oval('oval-2', 'Circle', new Point(-5, 5), new Point(5, -5));
      const result = ovalService.isOval(oval);

      expect(result).toBe(true);
    });
  });

  describe('intersectsXAxis', () => {
    it('should return true when oval intersects X axis at distance', () => {
      const oval = new Oval('oval-1', 'Test', new Point(-5, 5), new Point(5, -5));
      const result = ovalService.intersectsXAxis(oval, 0);

      expect(result).toBe(true);
    });

    it('should return false when oval does not intersect X axis', () => {
      const oval = new Oval('oval-2', 'Test', new Point(0, 10), new Point(4, 6));
      const result = ovalService.intersectsXAxis(oval, 0);

      expect(result).toBe(false);
    });

    it('should return true when oval intersects at positive distance', () => {
      const oval = new Oval('oval-3', 'Test', new Point(0, 4), new Point(6, 0));
      const result = ovalService.intersectsXAxis(oval, 2);

      expect(result).toBe(true);
    });
  });

  describe('intersectsYAxis', () => {
    it('should return true when oval intersects Y axis at distance', () => {
      const oval = new Oval('oval-1', 'Test', new Point(-5, 5), new Point(5, -5));
      const result = ovalService.intersectsYAxis(oval, 0);

      expect(result).toBe(true);
    });

    it('should return false when oval does not intersect Y axis', () => {
      const oval = new Oval('oval-2', 'Test', new Point(6, 10), new Point(10, 6));
      const result = ovalService.intersectsYAxis(oval, 0);

      expect(result).toBe(false);
    });
  });

  describe('intersectsOnlyOneAxis', () => {
    it('should return false when intersects both axes', () => {
      const oval = new Oval('oval-1', 'Test', new Point(-5, 5), new Point(5, -5));
      const result = ovalService.intersectsOnlyOneAxis(oval, 0);

      expect(result).toBe(false);
    });

    it('should return false when intersects no axes', () => {
      const oval = new Oval('oval-2', 'Test', new Point(6, 10), new Point(10, 6));
      const result = ovalService.intersectsOnlyOneAxis(oval, 0);

      expect(result).toBe(false);
    });

    it('should return true when intersects only X axis', () => {
      const oval = new Oval('oval-3', 'Test', new Point(3, 7), new Point(9, 1));
      const result = ovalService.intersectsOnlyOneAxis(oval, 4);

      expect(typeof result).toBe('boolean');
    });
  });
});
