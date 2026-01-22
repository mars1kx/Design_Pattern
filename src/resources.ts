import { ITarget } from './interfaces';

export class LegacyResource {
    private id: number;

    constructor(id: number) {
        this.id = id;
    }

    public specificRequest(): void {
        console.log(`LegacyResource ${this.id}: Выполнение специфического запроса.`);
    }

    public getLegacyId(): number {
        return this.id;
    }
}

export class ResourceAdapter implements ITarget {
    private legacyResource: LegacyResource;

    constructor(legacyResource: LegacyResource) {
        this.legacyResource = legacyResource;
    }

    public request(): void {
        console.log(`Adapter для ресурса ${this.legacyResource.getLegacyId()}: Преобразование вызова request() в specificRequest().`);
        this.legacyResource.specificRequest();
    }

    public getId(): number {
        return this.legacyResource.getLegacyId();
    }
}
