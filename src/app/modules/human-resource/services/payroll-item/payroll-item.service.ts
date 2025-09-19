import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollItemInterface} from "../../payroll/interfaces";

@Injectable({
  providedIn: 'root'
})
export class PayrollItemService extends BaseCrudService<PayrollItemInterface,{},{}>{

  protected override endpoint='/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-items-pageable',
    create: 'create-payroll-item',
    update: 'update-payroll-item',
    findById: 'get-payroll-item-by-id',
    findAll: 'all-payroll-items',
    activate: 'activate-payroll-Item',
    delete: 'delete-payroll-item',
    softDelete: 'soft-delete-payroll-item',
  };
  constructor() {
    super();
  }
}
