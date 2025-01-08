import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {EmployeeInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _employees: WritableSignal<EmployeeInterface[] | null> = signal(null);

  get employees(): WritableSignal<EmployeeInterface[] | null> {
    return this._employees;
  }

  createEmployee(employee:{}): Observable<EmployeeInterface | HttpErrorResponse> {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<EmployeeInterface>(`${environment.apiUrl}/v1/hr/employee/employee/create`, employee, { headers })
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }


  loadAllEmployees(): Observable<EmployeeInterface[] | null> {
    return this.http.get<EmployeeInterface[]>(`${environment.apiUrl}/v1/hr/employee/all-employees`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._employees.set(null);
          return of(null);
        }),
        tap((data) => {
          this._employees.set(data);
        })
      );
  }

  deactivateEmployee(id: number, status: boolean): Observable<EmployeeInterface | null> {
    console.log(`${environment.apiUrl}/v1/groups/activate-group/${id}/${status}`)
    return this.http.get<EmployeeInterface>(`${environment.apiUrl}/v1/groups/activate-group/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating group with id', id, error);
          return of(null);
        }),
        tap((employee) => {
          const currentEmployees = this._employees();
          if(currentEmployees && employee){
            this._employees.set(currentEmployees.map(g => g.id === id ? employee : g))
          }
        })
      );
  }

  deleteEmployee(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/groups/delete-group/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting group with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._employees();
          if(currentGroups){
            this._employees.set(currentGroups.filter((section) => section.id !== id))
          }
        })
      );
  }
}
