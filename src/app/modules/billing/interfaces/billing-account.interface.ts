import { BaseInterface } from "../../../utilities/interfaces/BaseInterface";

export interface BillingAccount extends BaseInterface {
    student: any; // We can use AdmissionStudent interface if needed
    balance: number;
    currency: string;
    status: 'ACTIVE' | 'SUSPENDED' | 'CLOSED';
}

export interface Transaction extends BaseInterface {
    amount: number;
    currency: string;
    type: 'DEBIT' | 'CREDIT';
    reference: string;
    description: string;
    transactionDate: string;
}
