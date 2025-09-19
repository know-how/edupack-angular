import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {SectionInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class SectionService extends BaseCrudService<SectionInterface, {},{}>{

  protected override endpoint ='/v1/hr';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-sections-pageable',
    create: 'create-section',
    update: 'update-section',
    findById: 'get-by-id-section',
    findAll: 'all-sections',
    softDelete: 'soft-delete-section',
    delete: 'delete-section',
    activate: 'activate-section',
  };

  constructor() {
    super();
  }


}
