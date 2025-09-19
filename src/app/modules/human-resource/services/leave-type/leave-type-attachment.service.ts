import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {LeaveAttachmentTypeInterface} from "../../leave/interfaces/LeaveAttachmentTypeInterface";
import {PaginationInterface} from "../../../../utilities/interfaces/PaginationInterface";
import {SectionInterface} from "../../hr/interfaces";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class LeaveTypeAttachmentService extends BaseCrudService<LeaveAttachmentTypeInterface,{},{}>{

  protected override endpoint = '/v1/hr/leave';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-leave-attachment-types-pageable',
    create: 'create-leave-attachment-type',
    update: 'update-leave-attachment-type',
    findById: 'get-leave-attachment-type-by-id',
    findAll: 'all-leave-attachment-types',
    activate: 'activate-leave-attachment-type',
    delete: 'delete-leave-attachment-type',
    softDelete: 'soft-delete-leave-attachment',
  };

}
