import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {PayrollTimeOffTypeInterface} from "../../payroll/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {PaginationInterface} from "../../../../utilities/interfaces/PaginationInterface";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class PayrollTimeOffTypeService extends BaseCrudService<PayrollTimeOffTypeInterface, {  }, {}>{

  protected override endpoint = '/v1/hr/payroll';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-time-off-types-pageable',
    create: 'create-time-off-type',
    update: 'update-time-off-type',
    findById: 'get-time-off-type-by-id',
    findAll: 'all-time-off-types',
    delete: 'delete-time-off-type',
    activate: 'activate-payroll-time-off-type',
  };

   constructor() {
     super();
   }
}
