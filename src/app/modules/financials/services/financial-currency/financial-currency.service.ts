import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {FinancialCurrencyInterface} from "../../interfaces/FinancialCurrencyInterface";

@Injectable({
  providedIn: 'root'
})
export class FinancialCurrencyService extends BaseCrudService<FinancialCurrencyInterface, {}, { }>{
  protected override endpoint: string ='/v1/financials';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-currencies-pageable',
    create: 'create-currency',
    update: 'update-currency',
    findById: 'get-currency-by-id',
    findAll: 'all-currencies',
    softDelete: 'soft-delete-currency',
    delete: 'permenantly-delete-currency',
    activate: 'activate-currency',
  };

  constructor() {
    super();
  }
}
