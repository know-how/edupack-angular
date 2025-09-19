import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumGradingCriteriaInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class GradingCriteriaService extends BaseCrudService<CurriculumGradingCriteriaInterface, {}, {}>{

  protected override endpoint = '/v1/curriculum';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-curriculum-grading-criteria-pageable',
    create: 'curriculum-create-grading-criteria',
    update: 'curriculum-update-grading-criteria',
    findById: 'get-grading-criteria-by-id',
    findAll: 'all-curriculum-grading-criteria',
    softDelete: 'soft-delete-grading-criteria',
    delete: 'delete-grading-criteria',
    activate: 'activate-grading-criteria',
  };
  constructor() {
    super();
  }

}
