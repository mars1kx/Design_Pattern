import { IRenderer } from "./IRenderer";

export class PrinterRenderer implements IRenderer {
    renderShape(name: string, properties: string): void {
        console.log(`[Printer] Printing ${name}: ${properties}`);
    }
}
