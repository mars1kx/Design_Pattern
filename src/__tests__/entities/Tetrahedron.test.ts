import { Tetrahedron } from '../../entities/Tetrahedron';
import { Point } from '../../entities/Point';

describe('Tetrahedron', () => {
  describe('constructor', () => {
    it('should create a tetrahedron with four vertices', () => {
      const v1 = new Point(0, 0, 0);
      const v2 = new Point(1, 0, 0);
      const v3 = new Point(0, 1, 0);
      const v4 = new Point(0, 0, 1);
      const tetrahedron = new Tetrahedron('tetra-1', 'Test Tetrahedron', v1, v2, v3, v4);

      expect(tetrahedron.id).toBe('tetra-1');
      expect(tetrahedron.name).toBe('Test Tetrahedron');
      expect(tetrahedron.vertex1).toBe(v1);
      expect(tetrahedron.vertex2).toBe(v2);
      expect(tetrahedron.vertex3).toBe(v3);
      expect(tetrahedron.vertex4).toBe(v4);
    });

    it('should store all vertices correctly', () => {
      const v1 = new Point(-1, -1, -1);
      const v2 = new Point(1, -1, -1);
      const v3 = new Point(-1, 1, -1);
      const v4 = new Point(-1, -1, 1);
      const tetrahedron = new Tetrahedron('tetra-2', 'Pyramid', v1, v2, v3, v4);

      expect(tetrahedron.vertex1.x).toBe(-1);
      expect(tetrahedron.vertex2.x).toBe(1);
      expect(tetrahedron.vertex3.y).toBe(1);
      expect(tetrahedron.vertex4.z).toBe(1);
    });
  });

  describe('toString', () => {
    it('should return correct string representation', () => {
      const v1 = new Point(0, 0, 0);
      const v2 = new Point(1, 0, 0);
      const v3 = new Point(0, 1, 0);
      const v4 = new Point(0, 0, 1);
      const tetrahedron = new Tetrahedron('tetra-1', 'Test Tetrahedron', v1, v2, v3, v4);

      const str = tetrahedron.toString();

      expect(str).toContain('Tetrahedron');
      expect(str).toContain('tetra-1');
      expect(str).toContain('Point(0, 0)');
      expect(str).toContain('Point(1, 0)');
    });
  });
});
