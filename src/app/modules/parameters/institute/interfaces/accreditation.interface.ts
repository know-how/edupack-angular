export interface Accreditation {
    id?: number;
    name: string;
    issuingBody: string;
    dateIssued?: string; // ISO Date string
    expiryDate?: string; // ISO Date string
    instituteId?: number;
}
