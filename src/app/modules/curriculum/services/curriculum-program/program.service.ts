import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {Router} from "@angular/router";
import {CurriculumProgramInterface} from "../../interfaces";

@Injectable({
  providedIn: 'root'
})
export class ProgramService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _categories: WritableSignal<CurriculumProgramInterface[] | null> = signal(null);

  get categories(): WritableSignal<CurriculumProgramInterface[] | null> {
    return this._categories;
  }

  createProgram(program:{}): Observable<CurriculumProgramInterface | HttpErrorResponse> {
    return this.http.post<CurriculumProgramInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-program`, program)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateProgram(program: CurriculumProgramInterface) : Observable<CurriculumProgramInterface | HttpErrorResponse> {
    return this.http.put<CurriculumProgramInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-program/${program.id}`, program)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllPrograms(): Observable<CurriculumProgramInterface[] | null> {
    return this.http.get<CurriculumProgramInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-program`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._categories.set(null);
          return of(null);
        }),
        tap((data) => {
          this._categories.set(data);
        })
      );
  }

  deactivateProgram(id: number, status: boolean): Observable<CurriculumProgramInterface | null> {
    return this.http.get<CurriculumProgramInterface>(`${environment.apiUrl}/v1/curriculum/activate-program/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating program with id', id, error);
          return of(null);
        }),
        tap((program) => {
          const currentPrograms = this._categories();
          if(currentPrograms && program){
            this._categories.set(currentPrograms.map(g => g.id === id ? program : g))
          }
        })
      );
  }

  deleteProgram(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-program/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting program with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._categories();
          if(currentGroups){
            this._categories.set(currentGroups.filter((program) => program.id !== id))
          }
        })
      );
  }
}
