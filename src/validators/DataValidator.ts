import { ValidationException } from '../exceptions/ValidationException.js';
import { NUMBER_PATTERN } from '../constants/regex.js';
import { MIN_COORDINATE_VALUE, MAX_COORDINATE_VALUE } from '../constants/shapes.js';

export class DataValidator {
  static validateNumber(value: string): number {
    if (!NUMBER_PATTERN.test(value)) {
      throw new ValidationException(`Invalid number format: ${value}`);
    }

    const numValue = parseFloat(value);

    if (!Number.isFinite(numValue)) {
      throw new ValidationException(`Number is not finite: ${value}`);
    }

    if (numValue < MIN_COORDINATE_VALUE || numValue > MAX_COORDINATE_VALUE) {
      throw new ValidationException(`Number out of range: ${value}`);
    }

    return numValue;
  }

  static validatePositiveNumber(value: number, paramName: string): void {
    if (value <= 0) {
      throw new ValidationException(`${paramName} must be positive, got: ${value}`);
    }
  }

  static validateNonNegativeNumber(value: number, paramName: string): void {
    if (value < 0) {
      throw new ValidationException(`${paramName} must be non-negative, got: ${value}`);
    }
  }

  static validateArrayLength(
    array: number[] | string[],
    expectedLength: number,
    shapeName: string,
  ): void {
    if (array.length !== expectedLength) {
      throw new ValidationException(
        `Invalid data count for ${shapeName}: expected ${expectedLength}, got ${array.length}`,
      );
    }
  }
}
