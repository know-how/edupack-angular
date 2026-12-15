import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';

export interface SystemCurrency {
    id?: number;
    name: string;
    code: string;
    symbol: string;
    symbolPosition?: string; // 'BEFORE' | 'AFTER'
    decimalPrecision?: number;
    subUnitName?: string;
    defaultCurrency?: boolean;
    exchangeRate?: number;
    effectiveDate?: string; // ISO date
    active: boolean;
}

export interface CurrencyExchangeRateVersion {
    id: number;
    currencyId: number;
    currencyCode: string;
    currencyName: string;
    baseCurrencyCode: string;
    rate: number;
    effectiveDate: string;
    versionLabel: string;
    status: string;
    notes?: string;
    createdDate?: string;
}

export interface CreateCurrencyExchangeRate {
    rate: number;
    effectiveDate: string;
    baseCurrencyCode?: string;
    notes?: string;
}

@Injectable({
    providedIn: 'root'
})
export class CurrencyService extends BaseCrudService<SystemCurrency, SystemCurrency, SystemCurrency> {
    protected override endpoint = '/v1/financials';

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: 'all-currencies-pageable',
        findAll: 'all-currencies',
        findById: 'get-currency-by-id',
        create: 'create-currency',
        update: 'update-currency',
        activate: 'activate-currency',
        delete: 'permenantly-delete-currency',
        softDelete: 'soft-delete-currency'
    };

    constructor() {
        super();
    }

    getExchangeRates(currencyId: number): Observable<CurrencyExchangeRateVersion[]> {
        return this.http.get<CurrencyExchangeRateVersion[]>(
            `${this.getUrl('currencies')}/${currencyId}/exchange-rates`
        );
    }

    createExchangeRate(currencyId: number, command: CreateCurrencyExchangeRate): Observable<CurrencyExchangeRateVersion> {
        return this.http.post<CurrencyExchangeRateVersion>(
            `${this.getUrl('currencies')}/${currencyId}/exchange-rates`,
            command
        );
    }
}
