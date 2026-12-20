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
    feeStructureId?: number | null;
    fiscalYearId: number;
    invoiceDate: string;
    dueDate?: string | null;
    currency?: string;
    taxTotal?: number;
    issuedBy?: number | null;
    notes?: string | null;
    lines: CreateInvoiceLinePayload[];
}

export interface InvoiceFeeStructureSummary {
    id: number;
    name: string;
    version?: number | null;
    status?: string | null;
    program?: { id: number; name: string; code?: string | null };
    academicYear?: { id: number; name: string | null };
    currency?: { id: number; code: string; name?: string | null };
}

export interface InvoiceFeeItemSummary {
    id: number;
    name: string;
    code: string;
    category?: string | null;
    glAccount?: { id: number; accountNumber: string; label?: string } | null;
}

export interface InvoiceStructureItemSummary {
    id: number;
    amount: number;
    mandatory?: boolean;
    billingFrequency?: string | null;
    feeItem?: InvoiceFeeItemSummary | null;
}

export interface InvoicePreviewLine {
    feeStructureItemId: number;
    feeItemId: number;
    feeCode: string;
    feeItem: string;
    category?: string | null;
    description: string;
    lineType: string;
    quantity: number;
    unitAmount: number;
    discountAmount: number;
    lineAmount: number;
    glRevenueAccountId?: number | null;
    glAccountNumber?: string | null;
    glAccountName?: string | null;
}

export interface InvoicePreview {
    studentAccount?: { id: number; accountNumber: string; currency: string } | null;
    feeStructure?: InvoiceFeeStructureSummary | null;
    lines: InvoicePreviewLine[];
    subtotal: number;
    discountTotal: number;
    totalAmount: number;
    billable: boolean;
    skipReason?: string | null;
}

export interface GenerateInvoicePayload {
    fiscalYearId: number;
    billingRunId?: number | null;
    invoiceDate?: string | null;
    dueDate?: string | null;
    issuedBy?: number | null;
    issue?: boolean;
}

export interface BillingJournalEntrySummary {
    id: number;
    entryNumber: string;
    status?: string;
    entryDate?: string;
    fiscalYear?: { id: number; yearName: string; status?: string } | null;
    fiscalPeriod?: { id: number; name: string; status?: string } | null;
}

export interface Invoice extends BaseInterface {
    invoiceNumber: string;
    studentAccount: StudentAccount;
    billingRun?: BillingRun | null;
    feeStructure?: InvoiceFeeStructureSummary | null;
    feeStructureVersion?: number | null;
    fiscalYearId: number;
    fiscalYear?: { id: number; yearName: string; status?: string; label?: string } | null;
    issuedByUser?: { id: number; username?: string; label?: string } | null;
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
    feeStructureItem?: InvoiceStructureItemSummary | null;
    feeItem?: InvoiceFeeItemSummary | null;
    lineNumber: number;
    lineType: 'TUITION' | 'HOSTEL' | 'REGISTRATION' | 'GRADUATION' | 'LIBRARY' | 'LAB' | 'OTHER';
    description: string;
    quantity: number;
    unitAmount: number;
    discountAmount: number;
    lineAmount: number;
    glRevenueAccountId?: number | null;
    glRevenueAccount?: { id: number; accountNumber: string; accountName: string; label?: string } | null;
    costCenterId?: number | null;
    costCenter?: { id: number; code: string; name: string; label?: string } | null;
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
    approvedByUser?: { id: number; username?: string; label?: string } | null;
    journalEntryId?: number | null;
    journalEntry?: BillingJournalEntrySummary | null;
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
    approvedByUser?: { id: number; username?: string; label?: string } | null;
    journalEntryId?: number | null;
    journalEntry?: BillingJournalEntrySummary | null;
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
    journalEntry?: BillingJournalEntrySummary | null;
    receiptId?: number | null;
    notes?: string | null;
}
