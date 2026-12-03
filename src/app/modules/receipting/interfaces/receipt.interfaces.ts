import { BaseInterface } from "../../../utilities/interfaces/BaseInterface";

export interface Receipt extends BaseInterface {
    receiptNumber: string;
    studentAccountId: number;
    payerName?: string | null;
    receiptDate: string;
    currency: string;
    totalAmount: number;
    paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'POS' | 'CARD' | 'ECOCASH' | 'ONEMONEY' | 'ZIPIT' | 'PAYNOW' | 'MUKURU' | 'OTHER';
    paymentReference?: string | null;
    bankDepositAccount?: string | null;
    status: 'GENERATED' | 'POSTED' | 'CANCELLED' | 'REFUNDED';
    journalEntryId?: number | null;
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
