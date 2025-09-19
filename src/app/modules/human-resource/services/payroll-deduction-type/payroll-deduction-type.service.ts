import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollDeductionTypeInterface} from "../../payroll/interfaces";

@Injectable({
  providedIn: 'root'
})
export class PayrollDeductionTypeService extends BaseCrudService<PayrollDeductionTypeInterface, {  }, {}>{

  protected override endpoint = '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-deduction-types-pageable',
    create: 'create-deduction-type',
    update: 'update-deduction-type',
    findById: 'get-deduction-type-by-id',
    findAll: 'all-deduction-types',
    delete: 'delete-deduction-type',
    softDelete: 'soft-delete-deduction-type',
  };
  constructor() {
    super();
  }
}
