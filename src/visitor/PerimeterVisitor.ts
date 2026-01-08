import { IShapeVisitor } from "./IShapeVisitor";
import { Oval } from "../entities/Oval";
import { Tetrahedron } from "../entities/Tetrahedron";

export class PerimeterVisitor implements IShapeVisitor {
    visitOval(oval: Oval): void {
        // Approximation formula
        const p = 2 * Math.PI * Math.sqrt((Math.pow(oval.radiusX, 2) + Math.pow(oval.radiusY, 2)) / 2);
        console.log(`Oval Perimeter (approx): ${p.toFixed(2)}`);
    }

    visitTetrahedron(tetrahedron: Tetrahedron): void {
        const p = 6 * tetrahedron.edgeLength;
        console.log(`Tetrahedron Total Edge Length: ${p}`);
    }
}
