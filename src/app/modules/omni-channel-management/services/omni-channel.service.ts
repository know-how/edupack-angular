import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../shared/services/base-crud.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UnifiedMessage, UnifiedThread } from '../interfaces/unified-message.interface';

@Injectable({
    providedIn: 'root'
})
export class OmniChannelService extends BaseCrudService {

    constructor(http: HttpClient) {
        super(http, "omnichannel");
    }

    getThreads(): Observable<UnifiedThread[]> {
        return this.http.get<UnifiedThread[]>(`${this.apiUrl}/threads`);
    }

    getMessages(threadId: number): Observable<UnifiedMessage[]> {
        return this.http.get<UnifiedMessage[]>(`${this.apiUrl}/threads/${threadId}/messages`);
    }

    sendMessage(threadId: number, content: string): Observable<UnifiedMessage> {
        return this.http.post<UnifiedMessage>(`${this.apiUrl}/threads/${threadId}/messages`, {
            contentBody: content
        });
    }
}
