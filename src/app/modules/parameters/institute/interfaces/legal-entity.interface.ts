export interface LegalEntity {
    id?: number;
    name: string;
    registrationNumber: string;
    taxId?: string;
    dateRegistered?: string; // ISO Date string
    expirationDate?: string | null; // ISO Date string; null when the entity does not expire
    documentUrl?: string | null;
    documentName?: string | null;
    instituteId?: number;
    expiryStatus?: string;
    expiryClass?: string;
}
