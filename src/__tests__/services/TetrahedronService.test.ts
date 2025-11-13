import { TetrahedronService } from '../../services/TetrahedronService';
import { Tetrahedron } from '../../entities/Tetrahedron';
import { Point } from '../../entities/Point';

describe('TetrahedronService', () => {
  let tetrahedronService: TetrahedronService;

  beforeEach(() => {
    tetrahedronService = new TetrahedronService();
  });

  describe('calculateVolume', () => {
    it('should calculate volume of unit tetrahedron', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-1',
        'Unit',
        new Point(0, 0, 0),
        new Point(1, 0, 0),
        new Point(0, 1, 0),
        new Point(0, 0, 1),
      );
      const volume = tetrahedronService.calculateVolume(tetrahedron);

      expect(volume).toBeCloseTo(1 / 6, 5);
      expect(volume).toBeGreaterThan(0);
    });

    it('should calculate volume of larger tetrahedron', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-2',
        'Large',
        new Point(0, 0, 0),
        new Point(2, 0, 0),
        new Point(0, 2, 0),
        new Point(0, 0, 2),
      );
      const volume = tetrahedronService.calculateVolume(tetrahedron);

      expect(volume).toBeCloseTo(8 / 6, 5);
      expect(volume).toBeGreaterThan(0);
    });

    it('should calculate volume with negative coordinates', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-3',
        'Negative',
        new Point(-1, -1, -1),
        new Point(1, -1, -1),
        new Point(-1, 1, -1),
        new Point(-1, -1, 1),
      );
      const volume = tetrahedronService.calculateVolume(tetrahedron);

      expect(volume).toBeGreaterThan(0);
      expect(Number.isFinite(volume)).toBe(true);
    });

    it('should have positive volume', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-4',
        'Test',
        new Point(0, 0, 0),
        new Point(3, 0, 0),
        new Point(0, 3, 0),
        new Point(1, 1, 3),
      );
      const volume = tetrahedronService.calculateVolume(tetrahedron);

      expect(volume).toBeGreaterThan(0);
    });
  });

  describe('calculateSurfaceArea', () => {
    it('should calculate surface area of tetrahedron', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-1',
        'Unit',
        new Point(0, 0, 0),
        new Point(1, 0, 0),
        new Point(0, 1, 0),
        new Point(0, 0, 1),
      );
      const area = tetrahedronService.calculateSurfaceArea(tetrahedron);

      expect(area).toBeGreaterThan(0);
      expect(Number.isFinite(area)).toBe(true);
    });

    it('should calculate surface area of larger tetrahedron', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-2',
        'Large',
        new Point(0, 0, 0),
        new Point(2, 0, 0),
        new Point(0, 2, 0),
        new Point(0, 0, 2),
      );
      const area = tetrahedronService.calculateSurfaceArea(tetrahedron);

      expect(area).toBeGreaterThan(0);
      expect(Number.isFinite(area)).toBe(true);
    });

    it('should have surface area greater than zero', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-3',
        'Test',
        new Point(0, 0, 0),
        new Point(5, 0, 0),
        new Point(0, 5, 0),
        new Point(2, 2, 5),
      );
      const area = tetrahedronService.calculateSurfaceArea(tetrahedron);

      expect(area).toBeGreaterThan(0);
    });
  });

  describe('isTetrahedron', () => {
    it('should return true for valid tetrahedron', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-1',
        'Valid',
        new Point(0, 0, 0),
        new Point(1, 0, 0),
        new Point(0, 1, 0),
        new Point(0, 0, 1),
      );
      const result = tetrahedronService.isTetrahedron(tetrahedron);

      expect(result).toBe(true);
    });

    it('should return false for coplanar points', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-2',
        'Invalid',
        new Point(0, 0, 0),
        new Point(1, 0, 0),
        new Point(0, 1, 0),
        new Point(1, 1, 0),
      );
      const result = tetrahedronService.isTetrahedron(tetrahedron);

      expect(result).toBe(false);
    });

    it('should return true for tetrahedron with negative coordinates', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-3',
        'Negative',
        new Point(-1, -1, -1),
        new Point(1, -1, -1),
        new Point(-1, 1, -1),
        new Point(-1, -1, 1),
      );
      const result = tetrahedronService.isTetrahedron(tetrahedron);

      expect(result).toBe(true);
    });
  });

  describe('isBaseOnCoordinatePlane', () => {
    it('should detect base on XY plane', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-1',
        'XY Base',
        new Point(0, 0, 0),
        new Point(2, 0, 0),
        new Point(0, 2, 0),
        new Point(0, 0, 2),
      );
      const result = tetrahedronService.isBaseOnCoordinatePlane(tetrahedron);

      expect(result.onXY).toBe(true);
      expect(typeof result.onXZ).toBe('boolean');
      expect(typeof result.onYZ).toBe('boolean');
    });

    it('should return object with all three plane checks', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-2',
        'Test',
        new Point(1, 1, 1),
        new Point(2, 1, 1),
        new Point(1, 2, 1),
        new Point(1, 1, 2),
      );
      const result = tetrahedronService.isBaseOnCoordinatePlane(tetrahedron);

      expect(result).toHaveProperty('onXY');
      expect(result).toHaveProperty('onXZ');
      expect(result).toHaveProperty('onYZ');
    });

    it('should handle tetrahedron with no base on coordinate planes', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-3',
        'General',
        new Point(1, 2, 3),
        new Point(2, 3, 4),
        new Point(3, 1, 2),
        new Point(4, 2, 1),
      );
      const result = tetrahedronService.isBaseOnCoordinatePlane(tetrahedron);

      expect(typeof result.onXY).toBe('boolean');
      expect(typeof result.onXZ).toBe('boolean');
      expect(typeof result.onYZ).toBe('boolean');
    });
  });

  describe('calculateVolumeRatioByPlane', () => {
    it('should calculate volume ratio for XY plane', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-1',
        'Test',
        new Point(0, 0, 0),
        new Point(2, 0, 0),
        new Point(0, 2, 0),
        new Point(0, 0, 2),
      );
      const result = tetrahedronService.calculateVolumeRatioByPlane(tetrahedron, 'xy', 0.5);

      expect(result).toHaveProperty('ratio');
      expect(result).toHaveProperty('smaller');
      expect(result).toHaveProperty('larger');
      expect(result.ratio).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(result.ratio)).toBe(true);
    });

    it('should have smaller and larger volumes sum to total', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-2',
        'Test',
        new Point(0, 0, 0),
        new Point(3, 0, 0),
        new Point(0, 3, 0),
        new Point(1, 1, 3),
      );
      const totalVolume = tetrahedronService.calculateVolume(tetrahedron);
      const result = tetrahedronService.calculateVolumeRatioByPlane(tetrahedron, 'xy', 1);

      expect(result.smaller + result.larger).toBeCloseTo(totalVolume, 2);
      expect(result.smaller).toBeGreaterThanOrEqual(0);
      expect(result.larger).toBeGreaterThanOrEqual(0);
    });

    it('should return zero ratio when plane does not intersect', () => {
      const tetrahedron = new Tetrahedron(
        'tetra-3',
        'Test',
        new Point(0, 0, 1),
        new Point(1, 0, 1),
        new Point(0, 1, 1),
        new Point(0, 0, 2),
      );
      const result = tetrahedronService.calculateVolumeRatioByPlane(tetrahedron, 'xy', -5);

      expect(result.ratio).toBe(0);
      expect(result.smaller).toBe(0);
    });
  });
});
