import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {JobCategoryInterface} from "../../recruitment/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class JobCategoryService extends BaseCrudService<JobCategoryInterface, {}, {}>{
  protected override endpoint ='/v1/hr/recruitment';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-job-categories-pageable',
    create: 'create-job-category',
    update: 'update-job-category',
    findById: 'get-job-category-by-id',
    findAll: 'all-job-categories',
    softDelete: 'soft-delete-job-category',
    delete: 'delete-job-category',
    activate: 'activate-job-category',
  };

}
