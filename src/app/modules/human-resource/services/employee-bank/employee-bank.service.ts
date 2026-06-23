import { Injectable } from '@angular/core';
import { BaseCrudService } from "../../../../utilities/services/base-crud.service";
import { environment } from "../../../../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})
export class EmployeeBankService extends BaseCrudService<any, any, any> {

    protected override endpoint = '/v1/hr';
    protected override actions = {
        ...super.actions,
        create: 'employee-bank/create',
        update: 'update-employee-bank',
        findById: 'get-by-id-employee-bank',
        delete: 'delete-employee-bank',
    };

    constructor() {
        super();
    }
}
