import { Oval } from "../entities/Oval";
import { Tetrahedron } from "../entities/Tetrahedron";

export interface IShapeVisitor {
    visitOval(oval: Oval): void;
    visitTetrahedron(tetrahedron: Tetrahedron): void;
}
