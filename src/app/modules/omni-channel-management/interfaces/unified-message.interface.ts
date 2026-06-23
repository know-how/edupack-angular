import { BaseEntity } from "../../../shared/interfaces/base-entity.interface";

export interface UnifiedMessage extends BaseEntity {
    threadId: number;
    direction: 'INBOUND' | 'OUTBOUND';
    contentType: 'TEXT' | 'IMAGE' | 'FILE' | 'TEMPLATE';
    contentBody: string;
    status: 'QUEUED' | 'SENT' | 'DELIVERED' | 'READ' | 'FAILED';
    timestamp: string;
}

export interface UnifiedThread extends BaseEntity {
    providerName: string; // e.g. "School WhatsApp"
    socialIdentityName: string; // e.g. "John Doe (Parent)"
    topic: string;
    status: 'OPEN' | 'PENDING' | 'CLOSED';
    lastMessagePreview: string;
    avatarUrl?: string; // Profile pic from WhatsApp/FB
}
