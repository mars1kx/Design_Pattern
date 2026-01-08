import { IRenderer } from "../bridge/IRenderer";
import { IShapeVisitor } from "../visitor/IShapeVisitor";

export abstract class Shape {
    protected renderer: IRenderer;

    constructor(renderer: IRenderer) {
        this.renderer = renderer;
    }

    abstract draw(): void;
    abstract accept(visitor: IShapeVisitor): void;
}
