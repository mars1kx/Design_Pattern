import { IObservable } from '../patterns/IObservable.js';
import { IObserver } from '../patterns/IObserver.js';

export abstract class Shape implements IObservable {
  private observers: IObserver[] = [];

  constructor(
    public readonly id: string,
    public name: string,
  ) {}

  abstract toString(): string;

  attach(observer: IObserver): void {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  detach(observer: IObserver): void {
    const index = this.observers.indexOf(observer);
    if (index !== -1) {
      this.observers.splice(index, 1);
    }
  }

  notify(): void {
    this.observers.forEach((observer) => observer.update(this));
  }
}
