import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {LeaveTypeInterface} from "../../leave/interfaces/LeaveTypeInterface";
import {PaginationInterface} from "../../../../utilities/interfaces/PaginationInterface";
import {LeaveAttachmentTypeInterface} from "../../leave/interfaces/LeaveAttachmentTypeInterface";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {HumanResourceLeaveCalendar} from "../../leave/interfaces/HumanResourceLeaveCalendarInterface";

@Injectable({
  providedIn: 'root'
})
export class LeaveTypeService extends BaseCrudService<LeaveTypeInterface, {}, {}>{
  protected override endpoint = '/v1/hr/leave';

  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'all-leave-types-pageable',
    create: 'create-leave-type',
    update: 'update-leave-type',
    findById: 'get-leave-type-by-id',
    findAll: 'all-leave-type',
    activate: 'activate-leave-type',
    delete: 'delete-leave-type',
    softDelete: 'soft-delete-leave-type',
  };
  constructor() {
    super();
  }

  // getLeaves(year: number): Observable<HumanResourceLeaveCalendar[]> {
  //   return this.http.get<HumanResourceLeaveCalendar[]>(`${this.apiUrl}?year=${year}`);
  // }
}
