import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../shared/services/base-crud.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Receipt } from '../interfaces/receipt.interface';

@Injectable({
    providedIn: 'root'
})
export class ReceiptingService extends BaseCrudService {

    constructor(http: HttpClient) {
        super(http, "receipting/receipts");
    }

    // Generate Receipt PDF
    generateReceiptPdf(receiptId: number): Observable<Blob> {
        return this.http.get(`${this.apiUrl}/${receiptId}/pdf`, { responseType: 'blob' });
    }
}
