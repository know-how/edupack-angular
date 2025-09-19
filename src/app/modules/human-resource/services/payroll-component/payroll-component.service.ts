import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollPayComponentInterface} from "../../payroll/interfaces";

@Injectable({
  providedIn: 'root'
})
export class PayrollComponentService extends BaseCrudService<PayrollPayComponentInterface,{},{}>{

  protected override endpoint='/v1/hr/payroll';
  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-pay-components-pageable',
    create: 'create-pay-component',
    update: 'update-pay-component',
    findById: 'get-pay-component-by-id',
    findAll: 'all-pay-components',
    activate: 'activate-pay-component',
    delete: 'delete-pay-component',
    softDelete: 'soft-delete-payroll',
  };
  constructor() {
    super();
  }
}
