import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollPayRateInterface} from "../../payroll/interfaces/PayrollPayRateInterface";

@Injectable({
  providedIn: 'root'
})
export class PayrollPayRateService extends BaseCrudService<PayrollPayRateInterface, {}, {}>{
  protected override endpoint = '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-pay-rate-pageable',
    create: 'create-pay-rate',
    update: 'update-pay-rate',
    findById: 'get-pay-rate-by-id',
    findAll: 'all-pay-rates',
    softDelete: 'soft-delete-pay-rate',
    delete: 'delete-pay-rate',
    activate: 'activate-pay-rate',
  };

  constructor() {
    super();
  }
}
