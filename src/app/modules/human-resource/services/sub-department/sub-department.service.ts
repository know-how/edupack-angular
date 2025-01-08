import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {SubDepartmentInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class SubDepartmentService {

  constructor() { }

  private readonly http = inject(HttpClient);

  private _subDepartments: WritableSignal<SubDepartmentInterface[] | null> = signal(null);

  get subDepartments(): WritableSignal<SubDepartmentInterface[] | null> {
    return this._subDepartments;
  }

  createSubDepartment(subDepartment:{}): Observable<SubDepartmentInterface | HttpErrorResponse> {
    return this.http.post<SubDepartmentInterface>(`${environment.apiUrl}/v1/hr/create-sub-department`, subDepartment)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }


  loadAllSubDepartments(): Observable<SubDepartmentInterface[] | null> {
    return this.http.get<SubDepartmentInterface[]>(`${environment.apiUrl}/v1/hr/all-sub-department`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._subDepartments.set(null);
          return of(null);
        }),
        tap((data) => {
          this._subDepartments.set(data);
        })
      );
  }

  deactivateSubDepartment(id: number, status: boolean): Observable<SubDepartmentInterface | null> {
    return this.http.get<SubDepartmentInterface>(`${environment.apiUrl}/v1/hr/activate-sub-department/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating group with id', id, error);
          return of(null);
        }),
        tap((subDepartment) => {
          const currentSubDepartments = this._subDepartments();
          if(currentSubDepartments && subDepartment){
            this._subDepartments.set(currentSubDepartments.map(g => g.id === id ? subDepartment : g))
          }
        })
      );
  }

  deleteSubDepartment(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/soft-delete-sub-department/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting group with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._subDepartments();
          if(currentGroups){
            this._subDepartments.set(currentGroups.filter((subDepartment) => subDepartment.id !== id))
          }
        })
      );
  }
}
