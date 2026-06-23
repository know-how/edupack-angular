import { Injectable } from '@angular/core';
import { HttpContext } from '@angular/common/http';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { Holiday } from '../interfaces/holiday.interface';
import { IS_PUBLIC } from '../../../core/auth/interceptors/auth.interceptor';

@Injectable({
    providedIn: 'root'
})
export class HolidayService extends BaseCrudService<Holiday, Holiday, Holiday> {
    protected override endpoint = '/v1/parameters/holidays-definition';
    private readonly PUBLIC_CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: 'all-pageable',
        findAll: 'all-holiday-definitions',
        findById: 'get-by-id',
        create: 'save',
        update: 'update', // Assuming update follows standard or needs to be mapped if it exists
        activate: 'activate',
        delete: 'delete',
        softDelete: 'soft-delete'
    };

    constructor() {
        super();
    }

    override findAll() {
        return this.http.get<Holiday[]>(this.getUrl(this.actions.findAll), this.PUBLIC_CONTEXT);
    }

    // Override save to match the create method name if needed, or update component aliases
    save(holiday: Holiday) {
        return this.create(holiday);
    }
}
