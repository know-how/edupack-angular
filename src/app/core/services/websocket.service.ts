import { Injectable } from '@angular/core';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Observable, Subject, retry, shareReplay } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
    providedIn: 'root'
})
export class WebSocketService {
    private socket$: WebSocketSubject<any> | null = null;
    private messageSubject$ = new Subject<any>();

    // Public observable for components to subscribe to
    public messages$ = this.messageSubject$.asObservable();

    constructor() { }

    public connect(): void {
        if (this.socket$ && !this.socket$.closed) {
            return;
        }

        const wsUrl = environment.apiUrl ? environment.apiUrl.replace('http', 'ws') + '/ws' : 'ws://localhost:8080/ws';

        this.socket$ = webSocket({
            url: wsUrl,
            openObserver: {
                next: () => console.log('[WebSocket] Connected'),
            },
            closeObserver: {
                next: () => console.log('[WebSocket] Disconnected'),
            }
        });

        this.socket$.pipe(
            retry({ delay: 3000 }) // Auto-reconnect
        ).subscribe({
            next: (msg) => this.messageSubject$.next(msg),
            error: (err) => console.error('[WebSocket] Error:', err),
        });
    }

    public sendMessage(type: string, payload: any): void {
        if (this.socket$) {
            this.socket$.next({ type, payload });
        }
    }

    public close(): void {
        if (this.socket$) {
            this.socket$.complete();
            this.socket$ = null;
        }
    }
}
