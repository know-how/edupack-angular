import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';

export interface HolidayType {
    id?: number;
    name: string;
    description?: string;
    active?: boolean;
}

@Injectable({ providedIn: 'root' })
export class HolidayTypeService extends BaseCrudService<HolidayType, HolidayType, HolidayType> {
    protected override endpoint = '/v1/parameters/holiday-types';

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: '',
        findAll: 'all',
        findById: '',
        create: 'create',
        update: 'update',
        activate: '',
        softDelete: 'delete',
        delete: 'delete'
    };

    constructor() { super(); }
}
