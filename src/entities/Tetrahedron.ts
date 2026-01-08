import { Shape } from "./Shape";
import { IRenderer } from "../bridge/IRenderer";
import { IShapeVisitor } from "../visitor/IShapeVisitor";

export class Tetrahedron extends Shape {
    public edgeLength: number;

    constructor(renderer: IRenderer, edgeLength: number) {
        super(renderer);
        this.edgeLength = edgeLength;
    }

    draw(): void {
        this.renderer.renderShape("Tetrahedron", `Edge Length: ${this.edgeLength}`);
    }

    accept(visitor: IShapeVisitor): void {
        visitor.visitTetrahedron(this);
    }
}
