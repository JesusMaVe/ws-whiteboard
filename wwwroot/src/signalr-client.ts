import * as signalR from '@microsoft/signalr';
import { DrawingStroke } from './types';

export class SignalRClient {
    private connection: signalR.HubConnection;
    private onReceiveStroke?: (stroke: DrawingStroke) => void;
    private onRemoveStroke?: (strokeId: string) => void;
    private onLoadStrokes?: (strokes: DrawingStroke[]) => void;
    private onClearCanvas?: () => void;

    constructor(hubUrl: string) {
        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(hubUrl)
            .withAutomaticReconnect()
            .configureLogging(signalR.LogLevel.Information)
            .build();

        this.setupEventHandlers();
    }

    private setupEventHandlers(): void {
        this.connection.on('ReceiveStroke', (stroke: DrawingStroke) => {
            if (this.onReceiveStroke) {
                this.onReceiveStroke(stroke);
            }
        });

        this.connection.on('RemoveStroke', (strokeId: string) => {
            if (this.onRemoveStroke) {
                this.onRemoveStroke(strokeId);
            }
        });

        this.connection.on('LoadStrokes', (strokes: DrawingStroke[]) => {
            if (this.onLoadStrokes) {
                this.onLoadStrokes(strokes);
            }
        });

        this.connection.on('ClearCanvas', () => {
            if (this.onClearCanvas) {
                this.onClearCanvas();
            }
        });
    }

    public async start(): Promise<void> {
        try {
            await this.connection.start();
            console.log('SignalR Connected');
        } catch (err) {
            console.error('SignalR Connection Error:', err);
            setTimeout(() => this.start(), 5000);
        }
    }

    public async sendStroke(stroke: DrawingStroke): Promise<void> {
        try {
            await this.connection.invoke('SendStroke', stroke);
        } catch (err) {
            console.error('Error sending stroke:', err);
        }
    }

    public async deleteStroke(strokeId: string): Promise<void> {
        try {
            await this.connection.invoke('DeleteStroke', strokeId);
        } catch (err) {
            console.error('Error deleting stroke:', err);
        }
    }

    public async clearCanvas(): Promise<void> {
        try {
            await this.connection.invoke('ClearCanvas');
        } catch (err) {
            console.error('Error clearing canvas:', err);
        }
    }

    public setOnReceiveStroke(callback: (stroke: DrawingStroke) => void): void {
        this.onReceiveStroke = callback;
    }

    public setOnRemoveStroke(callback: (strokeId: string) => void): void {
        this.onRemoveStroke = callback;
    }

    public setOnLoadStrokes(callback: (strokes: DrawingStroke[]) => void): void {
        this.onLoadStrokes = callback;
    }

    public setOnClearCanvas(callback: () => void): void {
        this.onClearCanvas = callback;
    }
}
