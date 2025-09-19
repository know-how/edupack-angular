import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {SubDepartmentInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class SubDepartmentService extends BaseCrudService<SubDepartmentInterface, {}, {}>{

  protected override endpoint= '/v1/hr';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-sub-departments-pageable',
    create: 'create-sub-department',
    update: 'update-sub-department',
    findById: 'get-by-id-sub-department',
    findAll: 'all-sub-department',
    softDelete: 'soft-delete-sub-department',
    delete: 'delete-sub-department',
    activate: 'activate-sub-department',
  };

  constructor() {
    super();
  }

}
