import { IShapeVisitor } from "./IShapeVisitor";
import { Oval } from "../entities/Oval";
import { Tetrahedron } from "../entities/Tetrahedron";

export class AreaVisitor implements IShapeVisitor {
    private totalArea: number = 0;

    visitOval(oval: Oval): void {
        const area = Math.PI * oval.radiusX * oval.radiusY;
        console.log(`Oval Area: ${area.toFixed(2)}`);
        this.totalArea += area;
    }

    visitTetrahedron(tetrahedron: Tetrahedron): void {
        const area = Math.sqrt(3) * Math.pow(tetrahedron.edgeLength, 2);
        console.log(`Tetrahedron Surface Area: ${area.toFixed(2)}`);
        this.totalArea += area;
    }
}
