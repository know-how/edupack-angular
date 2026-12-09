export interface Accreditation {
    id?: number;
    name: string;
    issuingBody: string;
    dateIssued?: string; // ISO Date string
    expiryDate?: string | null; // ISO Date string
    renewalDate?: string | null;
    reviewDate?: string | null;
    attachmentUrl?: string | null;
    attachmentName?: string | null;
    instituteId?: number;
    complianceStatus?: string;
    complianceClass?: string;
}
