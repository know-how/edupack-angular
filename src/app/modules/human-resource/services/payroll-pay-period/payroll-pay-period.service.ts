import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollPayPeriodInterface} from "../../payroll/interfaces";

@Injectable({
  providedIn: 'root'
})
export class PayrollPayPeriodService extends BaseCrudService<PayrollPayPeriodInterface, {}, {}>{
  protected override endpoint='/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-pay-periods-pageable',
    create: 'create-pay-period',
    update: 'update-pay-period',
    findById: 'get-pay-period-by-id',
    findAll: 'all-pay-periods',
    softDelete: 'soft-delete-payroll',
    delete: 'delete-pay-period',
    activate: 'activate-pay-period',
  };
  constructor() {
    super();
  }
}
