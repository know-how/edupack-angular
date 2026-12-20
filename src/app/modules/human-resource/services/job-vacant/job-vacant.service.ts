import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {JobVacantInterface} from "../../recruitment/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class JobVacantService extends BaseCrudService<JobVacantInterface, {}, {}>{
  protected override endpoint='/v1/hr/recruitment/job-vacants'
  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-job-vacancies-pageable',
    create: 'create-job-vacant',
    update: 'update-job-vacant',
    findById: 'get-job-vacant-by-id',
    findAll: 'all-job-vacancies',
    softDelete: 'soft-delete-vacant',
    delete: 'delete-vacant',
    activate: 'activate-job-vacant',
  };

  constructor() {
    super();
  }

}
