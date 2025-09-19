import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities";
import {PayrollInterface, PayrollItemInterface} from "../../payroll/interfaces";

@Injectable({
  providedIn: 'root'
})
export class PayrollDashboardService extends BaseCrudService<PayrollInterface,{},{}>{

  protected override endpoint='/v1/hr/payroll';

  constructor() {
    super();
  }
}
