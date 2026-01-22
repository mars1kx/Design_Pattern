export interface IObserver {
    update(resource: ITarget): void;
}

export interface ISubject {
    attach(observer: IObserver): void;
    detach(observer: IObserver): void;
    notify(resource: ITarget): void;
}

export interface ITarget {
    request(): void;
    getId(): number;
}
