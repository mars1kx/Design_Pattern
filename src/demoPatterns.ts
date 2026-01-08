import { ScreenRenderer } from "./bridge/ScreenRenderer";
import { PrinterRenderer } from "./bridge/PrinterRenderer";
import { Oval } from "./entities/Oval";
import { Tetrahedron } from "./entities/Tetrahedron";
import { AreaVisitor } from "./visitor/AreaVisitor";
import { PerimeterVisitor } from "./visitor/PerimeterVisitor";

const screen = new ScreenRenderer();
const printer = new PrinterRenderer();

const oval = new Oval(screen, 10, 20);
const tetrahedron = new Tetrahedron(printer, 5);

console.log("--- Bridge Pattern Demo ---");
oval.draw();
tetrahedron.draw();

console.log("\n--- Visitor Pattern Demo ---");
const areaVisitor = new AreaVisitor();
const perimeterVisitor = new PerimeterVisitor();

console.log("Calculating Area:");
oval.accept(areaVisitor);
tetrahedron.accept(areaVisitor);

console.log("\nCalculating Perimeter/Edge Sum:");
oval.accept(perimeterVisitor);
tetrahedron.accept(perimeterVisitor);
