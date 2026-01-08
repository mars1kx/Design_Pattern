import { Shape } from "./Shape";
import { IRenderer } from "../bridge/IRenderer";
import { IShapeVisitor } from "../visitor/IShapeVisitor";

export class Oval extends Shape {
    public radiusX: number;
    public radiusY: number;

    constructor(renderer: IRenderer, radiusX: number, radiusY: number) {
        super(renderer);
        this.radiusX = radiusX;
        this.radiusY = radiusY;
    }

    draw(): void {
        this.renderer.renderShape("Oval", `Radius X: ${this.radiusX}, Radius Y: ${this.radiusY}`);
    }

    accept(visitor: IShapeVisitor): void {
        visitor.visitOval(this);
    }
}
