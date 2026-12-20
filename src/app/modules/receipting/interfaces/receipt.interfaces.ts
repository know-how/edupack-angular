import { BaseInterface } from "../../../utilities/interfaces/BaseInterface";

export interface ReceiptStudentAccountSummary {
    id: number;
    accountNumber: string;
    currency?: string;
    status?: string;
    label?: string;
    student?: { id: number; name?: string; label?: string; code?: string | null; email?: string | null } | null;
    campus?: { id: number; name: string; code?: string; label?: string } | null;
}

export interface ReceiptJournalEntrySummary {
    id: number;
    entryNumber: string;
    status?: string;
    entryDate?: string;
    fiscalYear?: { id: number; yearName: string; status?: string } | null;
    fiscalPeriod?: { id: number; name: string; status?: string } | null;
}

export interface Receipt extends BaseInterface {
    receiptNumber: string;
    studentAccountId: number;
    studentAccount?: ReceiptStudentAccountSummary | null;
    payerName?: string | null;
    receiptDate: string;
    currency: string;
    totalAmount: number;
    paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'POS' | 'CARD' | 'ECOCASH' | 'ONEMONEY' | 'ZIPIT' | 'PAYNOW' | 'MUKURU' | 'OTHER';
    paymentReference?: string | null;
    bankDepositAccount?: string | null;
    status: 'GENERATED' | 'POSTED' | 'CANCELLED' | 'REFUNDED';
    journalEntryId?: number | null;
    journalEntry?: ReceiptJournalEntrySummary | null;
    remarks?: string | null;
}

export interface ReceiptAllocation extends BaseInterface {
    allocationNumber: string;
    studentAccount: any;
    invoice?: any | null;
    paymentMethod: string;
    paymentDate: string;
    currency: string;
    amount: number;
    sourceDocumentType?: string | null;
    sourceDocumentId?: number | null;
    receiptId?: number | null;
    journalEntryId?: number | null;
    notes?: string | null;
}

export interface CaptureReceiptPayload {
    studentAccountId: number;
    invoiceId?: number | null;
    payerName?: string | null;
    receiptDate: string;
    currency?: string;
    totalAmount: number;
    paymentMethod: string;
    paymentReference?: string | null;
    bankDepositAccount?: string | null;
    remarks?: string | null;
    allocations?: { invoiceId: number; amount: number }[];
}
