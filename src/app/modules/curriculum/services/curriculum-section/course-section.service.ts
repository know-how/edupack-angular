import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumCourseSectionInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class CourseSectionService extends BaseCrudService<CurriculumCourseSectionInterface, {}, { }>{

  protected override endpoint ='/v1/curriculum';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-curriculum-section-pageable',
    create: 'curriculum-create-section',
    update: 'curriculum-update-section',
    findById: 'get-section-by-id',
    findAll: 'all-curriculum-section',
    softDelete: 'soft-delete-section',
    delete: 'delete-section',
    activate: 'activate-section',
  };

  constructor() {
    super();
  }
}
