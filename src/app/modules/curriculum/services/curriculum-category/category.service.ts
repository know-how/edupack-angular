import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumCategoryInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class CategoryService extends BaseCrudService<CurriculumCategoryInterface, {  }, {}>{

  protected override endpoint='/v1/curriculum'

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-curriculum-category-pageable',
    create: 'curriculum-create-category',
    update: 'curriculum-update-category',
    findById: 'get-category-by-id',
    findAll: 'all-curriculum-category',
    softDelete: 'soft-delete-category',
    delete: 'delete-category',
    activate: 'activate-category',
  };
  constructor() {
    super();
  }

}
