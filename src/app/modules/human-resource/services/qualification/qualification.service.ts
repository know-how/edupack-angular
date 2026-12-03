import { Injectable } from '@angular/core';
import { BaseCrudService } from "../../../../utilities/services/base-crud.service";
import { Observable } from "rxjs";
import { environment } from "../../../../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})
export class QualificationService extends BaseCrudService<any, any, any> { // You should replace 'any' with proper interfaces later

    protected override endpoint = '/v1/hr';
    protected override actions = {
        getPage: 'pageable',
        findAll: 'all',
        findById: 'qualification',
        create: 'qualification/create',
        update: 'qualification/update',
        activate: 'activate',
        softDelete: 'soft-delete',
        delete: 'qualification/delete',
    };

    constructor() {
        super();
    }

    getByEmployeeId(employeeId: number): Observable<any[]> {
        return this.http.get<any[]>(`${environment.apiUrl}${this.endpoint}/qualification/employee/${employeeId}`);
    }

    // Add other specific methods if needed
}
