import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';

export interface Country {
    id?: number;
    name: string;
    code: string;
    active: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class CountryService extends BaseCrudService<Country, Country, Country> {
    protected override endpoint = '/v1/settings/countries';

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: '', // No specific path, just base URL + params
        findAll: 'all',
        findById: '', // Base URL + ID
        create: '', // Base URL
        update: '', // Base URL + ID
        activate: 'activate-country',
        delete: 'delete-country'
    };

    constructor() {
        super();
    }
}
