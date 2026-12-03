import { Injectable } from '@angular/core';
import { BaseCrudService } from "../../../../utilities/services/base-crud.service";
import { environment } from "../../../../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})
export class EmployeeBankService extends BaseCrudService<any, any, any> {

    protected override endpoint = '/v1/hr';
    protected override actions = {
        getPage: 'pageable',
        findAll: 'all',
        findById: 'get-by-id-employee-bank',
        create: 'employee-bank/create',
        update: 'update-employee-bank',
        activate: 'activate',
        softDelete: 'soft-delete',
        delete: 'delete-employee-bank',
    };

    constructor() {
        super();
    }
}
