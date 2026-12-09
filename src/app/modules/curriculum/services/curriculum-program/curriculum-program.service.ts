import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Observable, of, tap, throwError } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { catchError } from "rxjs/operators";
import { Router } from "@angular/router";
import { CurriculumCourseInterface, CurriculumProgramInterface } from "../../interfaces";
import { BaseCrudService, CrudActions } from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class CurriculumProgramService extends BaseCrudService<CurriculumProgramInterface, {}, {}> {

  protected override endpoint = '/api/v1/curriculum/programs'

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

  getCourses(id: number): Observable<CurriculumCourseInterface[]> {
    return this.http.get<CurriculumCourseInterface[]>(`${environment.apiUrl}${this.endpoint}/${id}/courses`);
  }

}
