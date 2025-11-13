import { readFileSync } from 'fs';
import { resolve } from 'path';
import { ParseException } from '../exceptions/ParseException.js';
import { DataValidator } from '../validators/DataValidator.js';
import { WHITESPACE_PATTERN } from '../constants/regex.js';
import { logger } from '../utils/logger.js';

export class FileParser {
  static parseFile(filePath: string): number[][] {
    try {
      const absolutePath = resolve(filePath);
      logger.info(`Reading file: ${absolutePath}`);

      const content = readFileSync(absolutePath, 'utf-8');
      const lines = content.split('\n').filter((line) => line.trim().length > 0);

      const validData: number[][] = [];

      lines.forEach((line, index) => {
        try {
          const data = this.parseLine(line);
          validData.push(data);
          logger.info(`Line ${index + 1}: Successfully parsed ${data.length} numbers`);
        } catch (error) {
          if (error instanceof Error) {
            logger.warn(`Line ${index + 1}: Skipped due to error - ${error.message}`);
          }
        }
      });

      if (validData.length === 0) {
        throw new ParseException('No valid data found in file');
      }

      logger.info(`Total valid lines parsed: ${validData.length}`);
      return validData;
    } catch (error) {
      if (error instanceof ParseException) {
        throw error;
      }
      throw new ParseException(`Failed to read file: ${filePath}`);
    }
  }

  private static parseLine(line: string): number[] {
    const trimmedLine = line.trim();

    if (trimmedLine.length === 0) {
      throw new ParseException('Empty line');
    }

    const parts = trimmedLine.split(WHITESPACE_PATTERN);
    const numbers: number[] = [];

    parts.forEach((part) => {
      const num = DataValidator.validateNumber(part);
      numbers.push(num);
    });

    return numbers;
  }
}
