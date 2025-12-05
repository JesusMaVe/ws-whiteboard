export interface Point {
    x: number;
    y: number;
}

export interface DrawingStroke {
    id: string;
    points: Point[];
    color: string;
    width: number;
    createdAt: string;
}

export interface WhiteboardConfig {
    canvasId: string;
    hubUrl: string;
    defaultColor: string;
    defaultWidth: number;
}
