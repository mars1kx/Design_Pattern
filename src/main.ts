import { ObjectPool } from './ObjectPool';
import { IObserver, ITarget } from './interfaces';

class Client implements IObserver {
    private name: string;

    constructor(name: string) {
        this.name = name;
    }

    public run(): void {
        const pool = ObjectPool.getInstance();
        console.log(`\n${this.name}: Попытка получить ресурс...`);
        
        const resource = pool.acquireResource();

        if (resource) {
            this.useResource(resource);
        } else {
            console.log(`${this.name}: Ресурсов нет. Жду уведомления (подписываюсь).`);
            pool.attach(this);
        }
    }

    public update(resource: ITarget): void {
        console.log(`${this.name}: Получил уведомление о свободном ресурсе!`);
        this.useResource(resource);
    }

    private useResource(resource: ITarget): void {
        console.log(`${this.name}: Использую ресурс ${resource.getId()}.`);
        resource.request();

        setTimeout(() => {
            console.log(`${this.name}: Завершил работу. Возвращаю ресурс ${resource.getId()}.`);
            ObjectPool.getInstance().releaseResource(resource);
        }, Math.random() * 2000 + 1000);
    }
}

async function main() {
    const pool = ObjectPool.getInstance();
    
    const clients = [
        new Client("Client 1"),
        new Client("Client 2"),
        new Client("Client 3"),
        new Client("Client 4"),
        new Client("Client 5")
    ];

    console.log("--- Начало работы ---");
    pool.getStatus();

    for (const client of clients) {
        client.run();
        await new Promise(resolve => setTimeout(resolve, 200)); 
    }
    
    pool.getStatus();
}

main();
