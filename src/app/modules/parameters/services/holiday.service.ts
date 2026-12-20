import { Injectable } from '@angular/core';
import { HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { Holiday } from '../interfaces/holiday.interface';
import { IS_PUBLIC } from '../../../core/auth/interceptors/auth.interceptor';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class HolidayService extends BaseCrudService<Holiday, Holiday, Holiday> {
    protected override endpoint = '/v1/parameters/holidays-definition';
    private readonly PUBLIC_CONTEXT = { context: new HttpContext().set(IS_PUBLIC, true) };
    private readonly base = `${environment.apiUrl}/v1/parameters/holidays-definition`;

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: 'all-pageable',
        findAll: 'all-holiday-definitions',
        findById: 'get-by-id',
        create: 'save',
        update: 'update',
        activate: 'activate',
        delete: 'delete',
        softDelete: 'soft-delete'
    };

    constructor() { super(); }

    override findAll() {
        return this.http.get<Holiday[]>(this.getUrl(this.actions.findAll), this.PUBLIC_CONTEXT);
    }

    save(holiday: Holiday) { return this.create(holiday); }

    generateForCountry(countryCode: string, year: number): Observable<any> {
        return this.http.post<any>(`${this.base}/generate-for-country/${countryCode}?year=${year}`, {});
    }

    generationHistory(): Observable<any[]> {
        return this.http.get<any[]>(`${this.base}/generation-history`);
    }
}
