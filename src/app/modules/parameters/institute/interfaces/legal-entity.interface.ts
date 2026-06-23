export interface LegalEntity {
    id?: number;
    name: string;
    registrationNumber: string;
    taxId?: string;
    dateRegistered?: string; // ISO Date string
    instituteId?: number;
}
