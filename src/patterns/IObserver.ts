import { Shape } from '../entities/Shape.js';

export interface IObserver {
  update(shape: Shape): void;
}
