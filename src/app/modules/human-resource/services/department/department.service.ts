import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {DepartmentInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class DepartmentService extends BaseCrudService<DepartmentInterface, {}, {}>{

  protected override endpoint ='/v1/hr';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-departments-pageable',
    create: 'create-department',
    update: 'update-department',
    findById: 'get-department-by-id',
    findAll: 'all-departments',
    softDelete: 'soft-delete-department',
    delete: 'delete-department',
    activate: 'activate-department',
  };

  constructor() {
    super();
  }


}
