import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../utilities/services/base-crud.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillingAccount, Transaction } from '../interfaces/billing-account.interface';

@Injectable({
    providedIn: 'root'
})
export class BillingService extends BaseCrudService<BillingAccount, any, any> {

    protected endpoint = 'billing/account';

    getStudentAccount(studentId: number): Observable<BillingAccount> {
        return this.http.get<BillingAccount>(`${this.getUrl('student', studentId)}`);
    }

    getTransactions(accountId: number): Observable<Transaction[]> {
        return this.http.get<Transaction[]>(`${this.getUrl(accountId.toString(), 'transactions')}`);
    }
}
