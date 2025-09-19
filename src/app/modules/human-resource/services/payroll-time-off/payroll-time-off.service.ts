import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class PayrollTimeOffService extends BaseCrudService<any, any, any>{

  protected override endpoint = '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-time-off-pageable',
    create: 'create-time-off',
    update: 'update-time-off',
    findById: 'get-time-off-by-id',
    findAll: 'all-time-offs',
    softDelete: 'soft-delete-time-off',
    delete: 'delete-time-off',
    activate: 'activate-time-off',
  };

  constructor() {
    super();
  }
}
