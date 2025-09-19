import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {Router} from "@angular/router";
import {CurriculumProgramInterface} from "../../interfaces";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class ProgramService extends BaseCrudService<CurriculumProgramInterface, {}, {}>{

  protected override endpoint = '/v1/curriculum'

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-curriculum-program-pageable',
    create: 'curriculum-create-program',
    update: 'curriculum-update-program',
    findById: 'get-program-by-id',
    findAll: 'all-curriculum-program',
    softDelete: 'soft-delete-program',
    delete: 'delete-program',
    activate: 'activate-program',
  };

  constructor() {
    super();
  }

}
