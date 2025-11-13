import { DataValidator } from '../../validators/DataValidator';
import { ValidationException } from '../../exceptions/ValidationException';

describe('DataValidator', () => {
  describe('validateNumber', () => {
    it('should validate positive integer', () => {
      const result = DataValidator.validateNumber('42');

      expect(result).toBe(42);
      expect(typeof result).toBe('number');
    });

    it('should validate negative integer', () => {
      const result = DataValidator.validateNumber('-42');

      expect(result).toBe(-42);
    });

    it('should validate positive float', () => {
      const result = DataValidator.validateNumber('3.14');

      expect(result).toBeCloseTo(3.14);
    });

    it('should validate negative float', () => {
      const result = DataValidator.validateNumber('-3.14');

      expect(result).toBeCloseTo(-3.14);
    });

    it('should validate zero', () => {
      const result = DataValidator.validateNumber('0');

      expect(result).toBe(0);
    });

    it('should throw error for invalid number with letters', () => {
      expect(() => DataValidator.validateNumber('5a')).toThrow(ValidationException);
      expect(() => DataValidator.validateNumber('5a')).toThrow('Invalid number format');
    });

    it('should throw error for invalid format', () => {
      expect(() => DataValidator.validateNumber('abc')).toThrow(ValidationException);
      expect(() => DataValidator.validateNumber('1.2.3')).toThrow(ValidationException);
    });

    it('should throw error for empty string', () => {
      expect(() => DataValidator.validateNumber('')).toThrow(ValidationException);
    });
  });

  describe('validatePositiveNumber', () => {
    it('should pass for positive number', () => {
      expect(() => DataValidator.validatePositiveNumber(5, 'test')).not.toThrow();
      expect(() => DataValidator.validatePositiveNumber(0.1, 'test')).not.toThrow();
    });

    it('should throw error for zero', () => {
      expect(() => DataValidator.validatePositiveNumber(0, 'radius')).toThrow(ValidationException);
      expect(() => DataValidator.validatePositiveNumber(0, 'radius')).toThrow('radius must be positive');
    });

    it('should throw error for negative number', () => {
      expect(() => DataValidator.validatePositiveNumber(-5, 'width')).toThrow(ValidationException);
      expect(() => DataValidator.validatePositiveNumber(-5, 'width')).toThrow('width must be positive');
    });
  });

  describe('validateNonNegativeNumber', () => {
    it('should pass for positive number', () => {
      expect(() => DataValidator.validateNonNegativeNumber(5, 'test')).not.toThrow();
    });

    it('should pass for zero', () => {
      expect(() => DataValidator.validateNonNegativeNumber(0, 'test')).not.toThrow();
    });

    it('should throw error for negative number', () => {
      expect(() => DataValidator.validateNonNegativeNumber(-5, 'area')).toThrow(ValidationException);
      expect(() => DataValidator.validateNonNegativeNumber(-5, 'area')).toThrow('area must be non-negative');
    });
  });

  describe('validateArrayLength', () => {
    it('should pass for correct length', () => {
      const array = ['1', '2', '3', '4'];

      expect(() => DataValidator.validateArrayLength(array, 4, 'Oval')).not.toThrow();
    });

    it('should throw error for incorrect length - too few', () => {
      const array = ['1', '2'];

      expect(() => DataValidator.validateArrayLength(array, 4, 'Oval')).toThrow(ValidationException);
      expect(() => DataValidator.validateArrayLength(array, 4, 'Oval')).toThrow('expected 4, got 2');
    });

    it('should throw error for incorrect length - too many', () => {
      const array = ['1', '2', '3', '4', '5'];

      expect(() => DataValidator.validateArrayLength(array, 4, 'Oval')).toThrow(ValidationException);
      expect(() => DataValidator.validateArrayLength(array, 4, 'Oval')).toThrow('expected 4, got 5');
    });
  });
});
