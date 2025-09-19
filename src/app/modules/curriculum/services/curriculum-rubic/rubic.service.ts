import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumRubicInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class RubicService extends BaseCrudService<CurriculumRubicInterface, {}, {}>{

  protected override endpoint= '/v1/curriculum';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-curriculum-rubic-pageable',
    create: 'curriculum-create-rubic',
    update: 'curriculum-update-rubic',
    findById: 'get-rubic-by-id',
    findAll: 'all-curriculum-rubic',
    softDelete: 'soft-delete-rubic',
    delete: 'delete-rubic',
    activate: 'activate-rubic',
  };

 constructor() {
    super();
  }


}
