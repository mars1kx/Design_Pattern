import { IObserver, ISubject, ITarget } from './interfaces';
import { LegacyResource, ResourceAdapter } from './resources';

export class ObjectPool implements ISubject {
    private static instance: ObjectPool;
    
    private resources: ITarget[] = [];
    private inUse: Set<ITarget> = new Set();
    private observers: IObserver[] = [];
    private readonly MAX_SIZE = 3;

    private constructor() {
        for (let i = 1; i <= this.MAX_SIZE; i++) {
            const legacy = new LegacyResource(i);
            const adapter = new ResourceAdapter(legacy);
            this.resources.push(adapter);
        }
        console.log(`ObjectPool создан с ${this.MAX_SIZE} ресурсами.`);
    }

    public static getInstance(): ObjectPool {
        if (!ObjectPool.instance) {
            ObjectPool.instance = new ObjectPool();
        }
        return ObjectPool.instance;
    }

    public acquireResource(): ITarget | null {
        if (this.resources.length > 0) {
            const resource = this.resources.pop();
            if (resource) {
                this.inUse.add(resource);
                console.log(`ObjectPool: Ресурс ${resource.getId()} выдан клиенту.`);
                return resource;
            }
        }
        console.log('ObjectPool: Нет доступных ресурсов.');
        return null;
    }

    public releaseResource(resource: ITarget): void {
        if (this.inUse.has(resource)) {
            if (this.observers.length > 0) {
                console.log(`ObjectPool: Ресурс ${resource.getId()} передается следующему наблюдателю.`);
                this.notify(resource);
            } else {
                this.inUse.delete(resource);
                this.resources.push(resource);
                console.log(`ObjectPool: Ресурс ${resource.getId()} возвращен в пул.`);
            }
        } else {
            console.log('ObjectPool: Попытка вернуть чужой или уже возвращенный ресурс.');
        }
    }

    public attach(observer: IObserver): void {
        const isExist = this.observers.indexOf(observer) !== -1;
        if (isExist) {
            return console.log('ObjectPool: Наблюдатель уже ожидает.');
        }
        console.log('ObjectPool: Клиент добавлен в очередь ожидания (подписался).');
        this.observers.push(observer);
    }

    public detach(observer: IObserver): void {
        const observerIndex = this.observers.indexOf(observer);
        if (observerIndex === -1) {
            return console.log('ObjectPool: Наблюдатель не найден.');
        }
        this.observers.splice(observerIndex, 1);
        console.log('ObjectPool: Наблюдатель удален из очереди.');
    }

    public notify(resource: ITarget): void {
        const observer = this.observers.shift();
        if (observer) {
            observer.update(resource);
        }
    }
    
    public getStatus(): void {
        console.log(`[Status] Доступно: ${this.resources.length}, Используется: ${this.inUse.size}, Ожидающих: ${this.observers.length}`);
    }
}
