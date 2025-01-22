import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumOutcomeInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class OutcomeService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _outcomes: WritableSignal<CurriculumOutcomeInterface[] | null> = signal(null);

  get outcomes(): WritableSignal<CurriculumOutcomeInterface[] | null> {
    return this._outcomes;
  }

  createOutcome(outcome:{}): Observable<CurriculumOutcomeInterface | HttpErrorResponse> {
    return this.http.post<CurriculumOutcomeInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-outcome`, outcome)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateOutcome(outcome: CurriculumOutcomeInterface) : Observable<CurriculumOutcomeInterface | HttpErrorResponse> {
    return this.http.put<CurriculumOutcomeInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-outcome/${outcome.id}`, outcome)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllOutcomes(): Observable<CurriculumOutcomeInterface[] | null> {
    return this.http.get<CurriculumOutcomeInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-outcome`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._outcomes.set(null);
          return of(null);
        }),
        tap((data) => {
          this._outcomes.set(data);
        })
      );
  }

  deactivateOutcome(id: number, status: boolean): Observable<CurriculumOutcomeInterface | null> {
    return this.http.get<CurriculumOutcomeInterface>(`${environment.apiUrl}/v1/curriculum/activate-outcome/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating outcome with id', id, error);
          return of(null);
        }),
        tap((outcome) => {
          const currentOutcomes = this._outcomes();
          if(currentOutcomes && outcome){
            this._outcomes.set(currentOutcomes.map(g => g.id === id ? outcome : g))
          }
        })
      );
  }

  deleteOutcome(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-outcome/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting outcome with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._outcomes();
          if(currentGroups){
            this._outcomes.set(currentGroups.filter((outcome) => outcome.id !== id))
          }
        })
      );
  }
}
