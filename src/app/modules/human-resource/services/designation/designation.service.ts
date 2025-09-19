import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {DesignationInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class DesignationService extends BaseCrudService<DesignationInterface, {}, {}>{
  protected override endpoint = '/v1/hr';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-designations-pageable',
    create: 'create-designation',
    update: 'update-designation',
    findById: 'get-by-id-designation',
    findAll: 'all-designations',
    softDelete: 'soft-delete-designation',
    activate: 'activate-designation',
    delete: 'delete-designation',
  };

  constructor() {
    super();
  }
}
