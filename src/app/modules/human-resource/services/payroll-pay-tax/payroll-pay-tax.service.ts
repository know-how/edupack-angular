import {Injectable} from '@angular/core';
import {PayrollPayTaxInterface} from "../../payroll/interfaces";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class PayrollPayTaxService extends BaseCrudService<PayrollPayTaxInterface,{}, {} >{

  // 1. Define the specific API endpoint for this resource.
  // The base service will use this to build all URLs.
  protected override endpoint = '/v1/hr/payroll';

  // 2. OVERRIDE the action names specific to payroll tax brackets
  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-tax-bracket-pageable',
    create: 'create-tax-bracket',
    update: 'update-tax-bracket',
    findById: 'get-tax-bracket-by-id',
    findAll: 'all-tax-brackets',
    softDelete: 'soft-delete-tax-bracket',
    activate: 'activate-payroll-tax-bracket',
    delete: 'delete-tax-bracket',
  };

  constructor() {
    super();
  }

}
