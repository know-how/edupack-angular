import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {PayrollContributionTypeInterface} from "../../payroll/interfaces";

@Injectable({
  providedIn: 'root'
})
export class PayrollContributionTypeService extends BaseCrudService<PayrollContributionTypeInterface, {  }, {}>{

  protected override endpoint = '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-payroll-contribution-types-pageable',
    create: 'create-contribution-type',
    update: 'update-contribution-type',
    findById: 'get-contribution-type-by-id',
    findAll: 'all-contribution-types',
    delete: 'delete-contribution-type',
    softDelete: 'soft-delete-contribution-type',
  };

  constructor() {
    super();
  }
}
