import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {ProgramInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class AdmissionProgramServiceService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _programs: WritableSignal<ProgramInterface[] | null> = signal(null);

  get programs(): WritableSignal<ProgramInterface[] | null> {
    return this._programs;
  }

  createProgram(program:{}): Observable<ProgramInterface | HttpErrorResponse> {
    const token = localStorage.getItem('token');

    return this.http.post<ProgramInterface>(`${environment.apiUrl}/v1/hr/create-program`, program)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllPrograms(): Observable<ProgramInterface[] | null> {
    return this.http.get<ProgramInterface[]>(`${environment.apiUrl}/v1/hr/all-program`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._programs.set(null);
          return of(null);
        }),
        tap((data) => {
          this._programs.set(data);
        })
      );
  }

  deactivateProgram(id: number, status: boolean): Observable<ProgramInterface | null> {
    return this.http.get<ProgramInterface>(`${environment.apiUrl}/v1/hr/activate-program/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating program with id', id, error);
          return of(null);
        }),
        tap((program) => {
          const currentPrograms = this._programs();
          if(currentPrograms && program){
            this._programs.set(currentPrograms.map(g => g.id === id ? program : g))
          }
        })
      );
  }

  deleteProgram(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/soft-delete-program/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting program with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._programs();
          if(currentGroups){
            this._programs.set(currentGroups.filter((program) => program.id !== id))
          }
        })
      );
  }
}
