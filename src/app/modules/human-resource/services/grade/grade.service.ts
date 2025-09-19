import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {GradeInterface} from "../../hr/interfaces";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class GradeService extends BaseCrudService<GradeInterface, {}, {}>{

  protected override endpoint = '/v1/hr';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-grades-pageable',
    create: 'create-grade',
    update: 'update-grade',
    findById: 'get-by-id-grade',
    findAll: 'all-grades',
    softDelete: 'soft-delete-grade',
    delete: 'delete-grade',
    activate: 'activate-grade',
  };

  constructor() {
    super();
  }
  private _grades: WritableSignal<GradeInterface[] | null> = signal(null);

  get grades(): WritableSignal<GradeInterface[] | null> {
    return this._grades;
  }


}
