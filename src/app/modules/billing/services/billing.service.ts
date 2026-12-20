import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import {
    StudentAccount,
    Invoice,
    InvoiceLine,
    CreateInvoicePayload,
    GenerateInvoicePayload,
    InvoicePreview,
    CreditNote,
    DebitNote,
    PaymentAllocation,
    BillingRun
} from '../interfaces/billing.interfaces';

@Injectable({
    providedIn: 'root'
})
export class StudentAccountService extends BaseCrudService<StudentAccount, StudentAccount, StudentAccount> {
    protected override endpoint = '/api/billing/accounts';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        update: '',
        delete: ''
    };

    byStudent(studentId: number): Observable<StudentAccount> {
        return this.http.get<StudentAccount>(`${environment.apiUrl}${this.endpoint}/student/${studentId}`);
    }
}

@Injectable({
    providedIn: 'root'
})
export class InvoiceService extends BaseCrudService<Invoice, CreateInvoicePayload, CreateInvoicePayload> {
    protected override endpoint = '/api/billing/invoices';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        update: '',
        delete: ''
    };

    lines(invoiceId: number): Observable<InvoiceLine[]> {
        return this.http.get<InvoiceLine[]>(`${environment.apiUrl}${this.endpoint}/${invoiceId}/lines`);
    }

    issue(invoiceId: number, issuedBy?: number): Observable<Invoice> {
        return this.http.post<Invoice>(`${environment.apiUrl}${this.endpoint}/${invoiceId}/issue`,
            issuedBy ? { issuedBy } : {});
    }

    previewFromStructure(studentAccountId: number, fiscalYearId: number, invoiceDate?: string): Observable<InvoicePreview> {
        const params: Record<string, string> = { fiscalYearId: String(fiscalYearId) };
        if (invoiceDate) params['date'] = invoiceDate;
        return this.http.get<InvoicePreview>(`${environment.apiUrl}${this.endpoint}/preview/${studentAccountId}`, { params });
    }

    generateFromStructure(studentAccountId: number, payload: GenerateInvoicePayload): Observable<Invoice> {
        return this.http.post<Invoice>(`${environment.apiUrl}${this.endpoint}/generate/${studentAccountId}`, payload);
    }
}

@Injectable({
    providedIn: 'root'
})
export class CreditNoteService extends BaseCrudService<CreditNote, CreditNote, CreditNote> {
    protected override endpoint = '/api/billing/credit-notes';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        delete: ''
    };

    approve(id: number, approvedBy?: number): Observable<CreditNote> {
        return this.http.post<CreditNote>(`${environment.apiUrl}${this.endpoint}/${id}/approve`,
            approvedBy ? { approvedBy } : {});
    }

    post(id: number): Observable<CreditNote> {
        return this.http.post<CreditNote>(`${environment.apiUrl}${this.endpoint}/${id}/post`, {});
    }
}

@Injectable({
    providedIn: 'root'
})
export class DebitNoteService extends BaseCrudService<DebitNote, DebitNote, DebitNote> {
    protected override endpoint = '/api/billing/debit-notes';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        delete: ''
    };

    approve(id: number, approvedBy?: number): Observable<DebitNote> {
        return this.http.post<DebitNote>(`${environment.apiUrl}${this.endpoint}/${id}/approve`,
            approvedBy ? { approvedBy } : {});
    }

    post(id: number): Observable<DebitNote> {
        return this.http.post<DebitNote>(`${environment.apiUrl}${this.endpoint}/${id}/post`, {});
    }
}

@Injectable({
    providedIn: 'root'
})
export class PaymentAllocationService extends BaseCrudService<PaymentAllocation, PaymentAllocation, PaymentAllocation> {
    protected override endpoint = '/api/billing/allocations';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        delete: ''
    };
}

@Injectable({
    providedIn: 'root'
})
export class BillingRunService extends BaseCrudService<BillingRun, BillingRun, BillingRun> {
    protected override endpoint = '/api/billing/runs';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        delete: ''
    };

    execute(id: number): Observable<BillingRun> {
        return this.http.post<BillingRun>(`${environment.apiUrl}${this.endpoint}/${id}/execute`, {});
    }
}
