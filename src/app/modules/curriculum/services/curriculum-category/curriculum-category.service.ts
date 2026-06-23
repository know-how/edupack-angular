import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { CurriculumCategoryInterface } from "../../interfaces";
import { Observable, of, tap, throwError } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { catchError } from "rxjs/operators";
import { BaseCrudService, CrudActions } from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class CurriculumCategoryService extends BaseCrudService<CurriculumCategoryInterface, {}, {}> {

  protected override endpoint = '/api/v1/curriculum/setup/categories'

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: '',
    create: '',
    update: '',
    findById: '',
    findAll: 'all',
    softDelete: '',
    delete: 'hard',
    activate: 'activate',
  };
  constructor() {
    super();
  }

}
