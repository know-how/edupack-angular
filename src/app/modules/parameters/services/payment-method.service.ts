import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';

export interface PaymentMethod {
    id?: number;
    name: string;
    code: string;
    description?: string;
    type?: string;
    ledgerCode?: string;
    requiresReference?: boolean;
    requiresUpload?: boolean;
    transactionFeeType?: string;
    transactionFeeValue?: number;
    systemCurrency?: any; // or SystemCurrency if imported to avoid circular dep
}

@Injectable({
    providedIn: 'root'
})
export class PaymentMethodService extends BaseCrudService<PaymentMethod, PaymentMethod, PaymentMethod> {
    protected override endpoint = '/v1/settings/payment-method';

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: 'all-payment-methods-pageable',
        findAll: 'all-payment-method',
        findById: 'get-payment-method-by-id',
        create: 'create-payment-method',
        update: 'update-payment-method',
        activate: 'activate-payment-method',
        delete: 'delete-payment-method',
        softDelete: 'soft-delete-payment-method'
    };

    constructor() {
        super();
    }
}
