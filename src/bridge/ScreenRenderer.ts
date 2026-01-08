import { IRenderer } from "./IRenderer";

export class ScreenRenderer implements IRenderer {
    renderShape(name: string, properties: string): void {
        console.log(`[Screen] Displaying ${name}: ${properties}`);
    }
}
