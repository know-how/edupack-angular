import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumOutcomeInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class OutcomeService extends BaseCrudService<CurriculumOutcomeInterface, {}, {}>{

  protected override endpoint='/v1/curriculum';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-curriculum-outcome-pageable',
    create: 'curriculum-create-outcome',
    update: 'curriculum-update-outcome',
    findById: 'get-outcome-by-id',
    findAll: 'all-curriculum-outcome',
    softDelete: 'soft-delete-outcome',
    delete: 'delete-outcome',
    activate: 'activate-outcome',
  };
  constructor() {
    super();
  }
}
