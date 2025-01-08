import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {DepartmentInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _departments: WritableSignal<DepartmentInterface[] | null> = signal(null);

  get departments(): WritableSignal<DepartmentInterface[] | null> {
    return this._departments;
  }

  createDepartment(department:{}): Observable<DepartmentInterface | HttpErrorResponse> {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<DepartmentInterface>(`${environment.apiUrl}/v1/hr/create-department`, department, { headers })
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllDepartments(): Observable<DepartmentInterface[] | null> {
    return this.http.get<DepartmentInterface[]>(`${environment.apiUrl}/v1/hr/all-department`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._departments.set(null);
          return of(null);
        }),
        tap((data) => {
          this._departments.set(data);
        })
      );
  }

  deactivateDepartment(id: number, status: boolean): Observable<DepartmentInterface | null> {
    return this.http.get<DepartmentInterface>(`${environment.apiUrl}/v1/hr/activate-department/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating department with id', id, error);
          return of(null);
        }),
        tap((department) => {
          const currentDepartments = this._departments();
          if(currentDepartments && department){
            this._departments.set(currentDepartments.map(g => g.id === id ? department : g))
          }
        })
      );
  }

  deleteDepartment(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/soft-delete-department/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting department with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._departments();
          if(currentGroups){
            this._departments.set(currentGroups.filter((department) => department.id !== id))
          }
        })
      );
  }
}
