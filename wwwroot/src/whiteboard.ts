import { fabric } from 'fabric';
import { SignalRClient } from './signalr-client';
import { DrawingStroke, Point, WhiteboardConfig } from './types';

export class Whiteboard {
    private canvas: fabric.Canvas;
    private signalRClient: SignalRClient;
    private isDrawing: boolean = false;
    private currentStroke: Point[] = [];
    private currentColor: string;
    private currentWidth: number;
    private isEraserMode: boolean = false;
    private strokeMap: Map<string, fabric.Path> = new Map();

    constructor(config: WhiteboardConfig) {
        this.canvas = new fabric.Canvas(config.canvasId, {
            isDrawingMode: true,
            width: window.innerWidth,
            height: window.innerHeight - 60
        });

        this.currentColor = config.defaultColor;
        this.currentWidth = config.defaultWidth;
        this.updateBrush();

        this.signalRClient = new SignalRClient(config.hubUrl);
        this.setupSignalRHandlers();
        this.setupCanvasHandlers();
        this.setupWindowResize();
    }

    private updateBrush(): void {
        if (this.canvas.freeDrawingBrush) {
            this.canvas.freeDrawingBrush.color = this.currentColor;
            this.canvas.freeDrawingBrush.width = this.currentWidth;
        }
    }

    private setupCanvasHandlers(): void {
        this.canvas.on('path:created', (event: any) => {
            if (this.isEraserMode) {
                this.canvas.remove(event.path);
                return;
            }

            const path = event.path;
            const pathData = path.path;
            const points: Point[] = [];

            pathData.forEach((segment: any) => {
                if (segment.length >= 3) {
                    points.push({ x: segment[1], y: segment[2] });
                }
            });

            const strokeId = this.generateId();
            const stroke: DrawingStroke = {
                id: strokeId,
                points: points,
                color: this.currentColor,
                width: this.currentWidth,
                createdAt: new Date().toISOString()
            };

            (path as any).strokeId = strokeId;
            this.strokeMap.set(strokeId, path);
            this.signalRClient.sendStroke(stroke);
        });

        this.canvas.on('mouse:down', (event: any) => {
            if (!this.isEraserMode || !event.target) return;

            const clickedPath = event.target;
            const strokeId = (clickedPath as any).strokeId;

            if (strokeId) {
                this.removeStroke(strokeId);
                this.signalRClient.deleteStroke(strokeId);
            }
        });
    }

    private setupSignalRHandlers(): void {
        this.signalRClient.setOnReceiveStroke((stroke: DrawingStroke) => {
            this.drawStroke(stroke);
        });

        this.signalRClient.setOnRemoveStroke((strokeId: string) => {
            this.removeStroke(strokeId);
        });

        this.signalRClient.setOnLoadStrokes((strokes: DrawingStroke[]) => {
            strokes.forEach(stroke => this.drawStroke(stroke));
        });

        this.signalRClient.setOnClearCanvas(() => {
            this.canvas.clear();
            this.strokeMap.clear();
        });
    }

    private drawStroke(stroke: DrawingStroke): void {
        if (stroke.points.length < 2) return;

        const pathData: any[] = [['M', stroke.points[0].x, stroke.points[0].y]];

        for (let i = 1; i < stroke.points.length; i++) {
            pathData.push(['L', stroke.points[i].x, stroke.points[i].y]);
        }

        const path = new fabric.Path(pathData, {
            stroke: stroke.color,
            strokeWidth: stroke.width,
            fill: '',
            selectable: this.isEraserMode,
            evented: this.isEraserMode
        });

        (path as any).strokeId = stroke.id;
        this.strokeMap.set(stroke.id, path);
        this.canvas.add(path);
        this.canvas.renderAll();
    }

    private removeStroke(strokeId: string): void {
        const path = this.strokeMap.get(strokeId);
        if (path) {
            this.canvas.remove(path);
            this.strokeMap.delete(strokeId);
            this.canvas.renderAll();
        }
    }

    private setupWindowResize(): void {
        window.addEventListener('resize', () => {
            this.canvas.setDimensions({
                width: window.innerWidth,
                height: window.innerHeight - 60
            });
        });
    }

    private generateId(): string {
        return Math.random().toString(36).substring(2) + Date.now().toString(36);
    }

    public async start(): Promise<void> {
        await this.signalRClient.start();
    }

    public setColor(color: string): void {
        this.currentColor = color;
        this.updateBrush();
    }

    public setWidth(width: number): void {
        this.currentWidth = width;
        this.updateBrush();
    }

    public toggleEraser(): void {
        this.isEraserMode = !this.isEraserMode;

        if (this.isEraserMode) {
            this.canvas.isDrawingMode = false;
            this.canvas.selection = false;

            this.strokeMap.forEach((path) => {
                path.set({
                    selectable: true,
                    evented: true
                });
            });
        } else {
            this.canvas.isDrawingMode = true;
            this.canvas.selection = false;

            this.strokeMap.forEach((path) => {
                path.set({
                    selectable: false,
                    evented: false
                });
            });
        }

        this.canvas.renderAll();
    }

    public isEraser(): boolean {
        return this.isEraserMode;
    }

    public clear(): void {
        this.canvas.clear();
        this.strokeMap.clear();
        this.signalRClient.clearCanvas();
    }
}
