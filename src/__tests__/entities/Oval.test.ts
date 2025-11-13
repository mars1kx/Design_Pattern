import { Oval } from '../../entities/Oval';
import { Point } from '../../entities/Point';

describe('Oval', () => {
  describe('constructor', () => {
    it('should create an oval with valid points', () => {
      const topLeft = new Point(0, 4);
      const bottomRight = new Point(6, 0);
      const oval = new Oval('oval-1', 'Test Oval', topLeft, bottomRight);

      expect(oval.id).toBe('oval-1');
      expect(oval.name).toBe('Test Oval');
      expect(oval.topLeft).toBe(topLeft);
      expect(oval.bottomRight).toBe(bottomRight);
    });

    it('should store points correctly', () => {
      const topLeft = new Point(-5, 5);
      const bottomRight = new Point(5, -5);
      const oval = new Oval('oval-2', 'Circle', topLeft, bottomRight);

      expect(oval.topLeft.x).toBe(-5);
      expect(oval.topLeft.y).toBe(5);
      expect(oval.bottomRight.x).toBe(5);
      expect(oval.bottomRight.y).toBe(-5);
    });
  });

  describe('toString', () => {
    it('should return correct string representation', () => {
      const topLeft = new Point(0, 4);
      const bottomRight = new Point(6, 0);
      const oval = new Oval('oval-1', 'Test Oval', topLeft, bottomRight);

      const str = oval.toString();

      expect(str).toContain('Oval');
      expect(str).toContain('oval-1');
      expect(str).toContain('Point(0, 4)');
      expect(str).toContain('Point(6, 0)');
    });
  });
});
