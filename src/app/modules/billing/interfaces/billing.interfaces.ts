import { BaseInterface } from "../../../utilities/interfaces/BaseInterface";

export interface StudentAccount extends BaseInterface {
    accountNumber: string;
    studentId: number;
    campusId?: number | null;
    currency: string;
    status: 'ACTIVE' | 'FROZEN' | 'CLOSED';
    creditLimit?: number | null;
}

export interface BillingRun extends BaseInterface {
    runNumber: string;
    runName: string;
    runType: 'TUITION' | 'HOSTEL' | 'REGISTRATION' | 'GRADUATION' | 'LIBRARY' | 'MANUAL' | 'ALL';
    status: 'DRAFT' | 'RUNNING' | 'COMPLETED' | 'PARTIAL' | 'FAILED' | 'REVERSED';
    fiscalYearId: number;
    academicYearId?: number | null;
    programId?: number | null;
    runDate: string;
    operatorId?: number | null;
    parametersJson?: Record<string, unknown>;
    summaryJson?: Record<string, unknown>;
}

export interface CreateInvoiceLinePayload {
    lineType: string;
    description: string;
    quantity: number;
    unitAmount: number;
    discountAmount?: number;
    glRevenueAccountId?: number | null;
    costCenterId?: number | null;
    refundable?: boolean;
}

export interface CreateInvoicePayload {
    studentAccountId: number;
    billingRunId?: number | null;
    fiscalYearId: number;
    invoiceDate: string;
    dueDate?: string | null;
    currency?: string;
    taxTotal?: number;
    issuedBy?: number | null;
    notes?: string | null;
    lines: CreateInvoiceLinePayload[];
}

export interface Invoice extends BaseInterface {
    invoiceNumber: string;
    studentAccount: StudentAccount;
    billingRun?: BillingRun | null;
    fiscalYearId: number;
    invoiceDate: string;
    dueDate: string;
    currency: string;
    subtotal: number;
    discountTotal: number;
    taxTotal: number;
    totalAmount: number;
    totalPaid: number;
    totalCredited: number;
    status: 'DRAFT' | 'ISSUED' | 'PARTIALLY_PAID' | 'PAID' | 'VOID' | 'CREDITED';
    issuedBy?: number | null;
    notes?: string | null;
}

export interface InvoiceLine extends BaseInterface {
    invoice: Invoice;
    feeItemId?: number | null;
    lineNumber: number;
    lineType: 'TUITION' | 'HOSTEL' | 'REGISTRATION' | 'GRADUATION' | 'LIBRARY' | 'LAB' | 'OTHER';
    description: string;
    quantity: number;
    unitAmount: number;
    discountAmount: number;
    lineAmount: number;
    glRevenueAccountId?: number | null;
    costCenterId?: number | null;
    refundable: boolean;
}

export interface CreditNote extends BaseInterface {
    creditNoteNumber: string;
    studentAccount: StudentAccount;
    invoice?: Invoice | null;
    reason: 'OVERCHARGE' | 'WITHDRAWAL' | 'DISCOUNT' | 'CORRECTION';
    noteDate: string;
    currency: string;
    totalAmount: number;
    status: 'DRAFT' | 'APPROVED' | 'POSTED' | 'VOID' | 'REVERSED';
    approvedBy?: number | null;
    journalEntryId?: number | null;
}

export interface DebitNote extends BaseInterface {
    debitNoteNumber: string;
    studentAccount: StudentAccount;
    invoice?: Invoice | null;
    reason: 'UNDERCHARGE' | 'CORRECTION' | 'PENALTY';
    noteDate: string;
    currency: string;
    totalAmount: number;
    status: 'DRAFT' | 'APPROVED' | 'POSTED' | 'VOID' | 'REVERSED';
    approvedBy?: number | null;
    journalEntryId?: number | null;
}

export interface PaymentAllocation extends BaseInterface {
    allocationNumber: string;
    studentAccount: StudentAccount;
    invoice?: Invoice | null;
    paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'POS' | 'CARD' | 'ECOCASH' | 'ONEMONEY' | 'ZIPIT' | 'PAYNOW' | 'MUKURU' | 'OTHER';
    paymentDate: string;
    currency: string;
    amount: number;
    sourceDocumentType?: string | null;
    sourceDocumentId?: number | null;
    journalEntryId?: number | null;
    notes?: string | null;
}
