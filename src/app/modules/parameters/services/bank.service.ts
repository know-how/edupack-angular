import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';

export interface Bank {
    id?: number;
    name: string;
    code: string;
    swiftCode?: string;
    headOfficeAddress?: string;
    contactDetails?: string;
    active?: boolean;
    branch?: string;
    accountNumber?: string;
    currencyId?: number;
    countryCode?: string;
    currency?: any; // To hold the full object if returned
}

@Injectable({
    providedIn: 'root'
})
export class BankService extends BaseCrudService<Bank, Bank, Bank> {
    protected override endpoint = '/v1/settings/bank';

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: 'banks-pagination',
        findAll: 'get-all-banks',
        findById: 'v1/banks',
        create: 'v1/banks',
        update: 'v1/banks',
        delete: 'v1/banks'
    };

    constructor() {
        super();
    }
}

