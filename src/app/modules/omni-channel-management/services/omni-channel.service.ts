import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../utilities/services/base-crud.service';
import { Observable } from 'rxjs';
import { UnifiedMessage, UnifiedThread } from '../interfaces/unified-message.interface';

@Injectable({
    providedIn: 'root'
})
export class OmniChannelService extends BaseCrudService<UnifiedMessage, {}, {}> {

    protected override endpoint = '/api/v1/omnichannel';

    constructor() {
        super();
    }

    getThreads(): Observable<UnifiedThread[]> {
        return this.http.get<UnifiedThread[]>(this.getUrl('threads'));
    }

    getMessages(threadId: number): Observable<UnifiedMessage[]> {
        return this.http.get<UnifiedMessage[]>(this.getUrl(`threads/${threadId}/messages`));
    }

    sendMessage(threadId: number, content: string): Observable<UnifiedMessage> {
        return this.http.post<UnifiedMessage>(this.getUrl(`threads/${threadId}/messages`), {
            contentBody: content
        });
    }
}
