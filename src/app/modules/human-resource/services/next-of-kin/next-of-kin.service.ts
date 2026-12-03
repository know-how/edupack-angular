import { Injectable } from '@angular/core';
import { BaseCrudService } from "../../../../utilities/services/base-crud.service";
import { Observable } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { HttpParams } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})
export class NextOfKinService extends BaseCrudService<any, any, any> { // You should replace 'any' with proper interfaces later

    protected override endpoint = '/v1/hr';
    protected override actions = {
        getPage: 'pageable',
        findAll: 'all',
        findById: 'next-of-kin',
        create: 'next-of-kin/create',
        update: 'next-of-kin/update',
        activate: 'activate',
        softDelete: 'soft-delete',
        delete: 'next-of-kin/delete',
    };

    constructor() {
        super();
    }

    getByEmployeeId(employeeId: number): Observable<any[]> {
        return this.http.get<any[]>(`${environment.apiUrl}${this.endpoint}/next-of-kin/employee/${employeeId}`);
    }

    // Add other specific methods if needed
}
