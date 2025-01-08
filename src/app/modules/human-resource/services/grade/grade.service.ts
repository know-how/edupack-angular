import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {GradeInterface} from "../../hr/interfaces";

@Injectable({
  providedIn: 'root'
})
export class GradeService {

  constructor() { }

  private readonly http = inject(HttpClient);

  private _grades: WritableSignal<GradeInterface[] | null> = signal(null);

  get grades(): WritableSignal<GradeInterface[] | null> {
    return this._grades;
  }

  createGrade(grade:{}): Observable<GradeInterface | HttpErrorResponse> {
    return this.http.post<GradeInterface>(`${environment.apiUrl}/v1/hr/create-grade`, grade)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllGrades(): Observable<GradeInterface[] | null> {
    return this.http.get<GradeInterface[]>(`${environment.apiUrl}/v1/hr/all-grades`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._grades.set(null);
          return of(null);
        }),
        tap((data) => {
          this._grades.set(data);
        })
      );
  }

  deactivateGrade(id: number, status: boolean): Observable<GradeInterface | null> {
    return this.http.get<GradeInterface>(`${environment.apiUrl}/v1/hr/activate-garde/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating grade with id', id, error);
          return of(null);
        }),
        tap((grade) => {
          const currentGrades = this._grades();
          if(currentGrades && grade){
            this._grades.set(currentGrades.map(g => g.id === id ? grade : g))
          }
        })
      );
  }

  deleteGrade(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/delete-grade/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._grades();
          if(currentGroups){
            this._grades.set(currentGroups.filter((grade) => grade.id !== id))
          }
        })
      );
  }

}
