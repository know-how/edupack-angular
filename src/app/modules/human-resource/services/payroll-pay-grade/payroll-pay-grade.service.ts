import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollPayGradeInterface} from "../../payroll/interfaces/PayrollPayGradeInterface";

@Injectable({
  providedIn: 'root'
})
export class PayrollPayGradeService extends BaseCrudService<PayrollPayGradeInterface, {}, {}>{

  protected override endpoint='/v1/hr/payroll';
  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-pay-grades-pageable',
    create: 'create-pay-grade',
    update: 'update-pay-grade',
    findById: 'get-pay-grade-by-id',
    findAll: 'all-pay-grades',
    activate: 'activate-pay-grade',
    delete: 'delete-pay-grade',
    softDelete: 'soft-delete-pay-grade',
  };
  constructor() {
    super();
  }
}
