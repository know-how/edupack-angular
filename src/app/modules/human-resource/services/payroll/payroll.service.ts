import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities";
import {PayrollInterface} from "../../payroll/interfaces";

@Injectable({
  providedIn: 'root'
})
export class PayrollService extends BaseCrudService<PayrollInterface,{}, {}>{

  protected override endpoint= '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payrolls-pageable',
    create: 'create-payroll',
    update: 'update-payroll',
    findById: 'get-payroll-by-id',
    findAll: 'all-payrolls',
    activate: 'activate-payroll',
    delete: 'delete-payroll',
    softDelete: 'soft-delete-payroll',
  };

  constructor() {
    super();
  }
}
