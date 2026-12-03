import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { Receipt, ReceiptAllocation, CaptureReceiptPayload } from '../interfaces/receipt.interfaces';

@Injectable({
    providedIn: 'root'
})
export class ReceiptingService extends BaseCrudService<Receipt, CaptureReceiptPayload, CaptureReceiptPayload> {

    protected override endpoint = '/api/receipting/receipts';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: 'capture',
        findById: '',
        delete: ''
    };

    /** Captures a payment as a receipt (auto receipt number, allocation, journal). */
    capture(payload: CaptureReceiptPayload): Observable<Receipt> {
        return this.http.post<Receipt>(`${environment.apiUrl}${this.endpoint}/capture`, payload);
    }

    allocations(receiptId: number): Observable<ReceiptAllocation[]> {
        return this.http.get<ReceiptAllocation[]>(`${environment.apiUrl}${this.endpoint}/${receiptId}/allocations`);
    }

    cancel(receiptId: number): Observable<Receipt> {
        return this.http.post<Receipt>(`${environment.apiUrl}${this.endpoint}/${receiptId}/cancel`, {});
    }
}
