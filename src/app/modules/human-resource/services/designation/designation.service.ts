import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {DesignationInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class DesignationService {

  constructor() { }

  private readonly http = inject(HttpClient);

  private _designations: WritableSignal<DesignationInterface[] | null> = signal(null);

  get designations(): WritableSignal<DesignationInterface[] | null> {
    return this._designations;
  }

  createDesignation(designation:{}): Observable<DesignationInterface | HttpErrorResponse> {
    return this.http.post<DesignationInterface>(`${environment.apiUrl}/v1/hr/create-designation`, designation)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }


  loadAllDesignations(): Observable<DesignationInterface[] | null> {
    return this.http.get<DesignationInterface[]>(`${environment.apiUrl}/v1/hr/all-designation`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._designations.set(null);
          return of(null);
        }),
        tap((data) => {
          this._designations.set(data);
        })
      );
  }

  deactivateDesignation(id: number, status: boolean): Observable<DesignationInterface | null> {
    console.log(`${environment.apiUrl}/v1/hr/activate-designation/${id}/${status}`)
    return this.http.get<DesignationInterface>(`${environment.apiUrl}/v1/hr/activate-designation/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating group with id', id, error);
          return of(null);
        }),
        tap((designation) => {
          const currentDesignations = this._designations();
          if(currentDesignations && designation){
            this._designations.set(currentDesignations.map(g => g.id === id ? designation : g))
          }
        })
      );
  }

  deleteDesignation(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/groups/delete-group/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting group with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._designations();
          if(currentGroups){
            this._designations.set(currentGroups.filter((section) => section.id !== id))
          }
        })
      );
  }
}
