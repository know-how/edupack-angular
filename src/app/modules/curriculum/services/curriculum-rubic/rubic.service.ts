import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumRubicInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class RubicService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _rubics: WritableSignal<CurriculumRubicInterface[] | null> = signal(null);

  get rubics(): WritableSignal<CurriculumRubicInterface[] | null> {
    return this._rubics;
  }

  createRubic(rubic:{}): Observable<CurriculumRubicInterface | HttpErrorResponse> {
    return this.http.post<CurriculumRubicInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-rubic`, rubic)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateRubic(rubic: CurriculumRubicInterface) : Observable<CurriculumRubicInterface | HttpErrorResponse> {
    return this.http.put<CurriculumRubicInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-rubic/${rubic.id}`, rubic)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllRubics(): Observable<CurriculumRubicInterface[] | null> {
    return this.http.get<CurriculumRubicInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-rubic`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._rubics.set(null);
          return of(null);
        }),
        tap((data) => {
          this._rubics.set(data);
        })
      );
  }

  deactivateRubic(id: number, status: boolean): Observable<CurriculumRubicInterface | null> {
    return this.http.get<CurriculumRubicInterface>(`${environment.apiUrl}/v1/curriculum/activate-rubic/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating rubic with id', id, error);
          return of(null);
        }),
        tap((rubic) => {
          const currentRubics = this._rubics();
          if(currentRubics && rubic){
            this._rubics.set(currentRubics.map(g => g.id === id ? rubic : g))
          }
        })
      );
  }

  deleteRubic(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-rubic/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting rubic with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._rubics();
          if(currentGroups){
            this._rubics.set(currentGroups.filter((rubic) => rubic.id !== id))
          }
        })
      );
  }
}
