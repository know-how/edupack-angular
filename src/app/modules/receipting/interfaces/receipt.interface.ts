import { BaseEntity } from "../../../shared/interfaces/base-entity.interface";

export interface Receipt extends BaseEntity {
    receiptNumber: string;
    student: any;
    amount: number;
    currency: string;
    paymentMethod: string; // Cash, Transfer, etc.
    transactionDate: string;
    items: ReceiptItem[];
}

export interface ReceiptItem {
    description: string;
    amount: number;
}
