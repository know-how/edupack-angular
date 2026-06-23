import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';

export interface SystemCurrency {
    id?: number;
    name: string;
    code: string;
    symbol: string;
    symbolPosition?: string; // 'Before' | 'After'
    decimalPrecision?: number;
    subUnitName?: string;
    defaultCurrency?: boolean;
    exchangeRate?: number;
    effectiveDate?: string; // or Date
    active: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class CurrencyService extends BaseCrudService<SystemCurrency, SystemCurrency, SystemCurrency> {
    protected override endpoint = '/v1/settings/currency';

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
}
