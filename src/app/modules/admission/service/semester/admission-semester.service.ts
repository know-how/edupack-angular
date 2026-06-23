import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { SemesterInterface } from "../../interfaces";
import { Observable, of, tap, throwError } from "rxjs";
import { environment } from "../../../../../environments/environment.development";
import { catchError } from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class AdmissionSemesterService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _semesters: WritableSignal<SemesterInterface[] | null> = signal(null);

  get semesters(): WritableSignal<SemesterInterface[] | null> {
    return this._semesters;
  }

  createSemester(semester: {}): Observable<SemesterInterface | HttpErrorResponse> {
    const token = localStorage.getItem('token');

    return this.http.post<SemesterInterface>(`${environment.apiUrl}/api/v1/admissions/setup/semesters`, semester)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(() => error)
        })
      );
  }

  loadAllSemesters(): Observable<SemesterInterface[] | null> {
    return this.http.get<SemesterInterface[]>(`${environment.apiUrl}/api/v1/admissions/setup/semesters/all`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._semesters.set(null);
          return of(null);
        }),
        tap((data) => {
          this._semesters.set(data);
        })
      );
  }

  deactivateSemester(id: number, status: boolean): Observable<SemesterInterface | null> {
    return this.http.put<SemesterInterface>(`${environment.apiUrl}/api/v1/admissions/setup/semesters/${id}/activate?status=${status}`, {})
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating semester with id', id, error);
          return of(null);
        }),
        tap((semester) => {
          const currentSemesters = this._semesters();
          if (currentSemesters && semester) {
            this._semesters.set(currentSemesters.map(g => g.id === id ? semester : g))
          }
        })
      );
  }

  deleteSemester(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/api/v1/admissions/setup/semesters/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting semester with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._semesters();
          if (currentGroups) {
            this._semesters.set(currentGroups.filter((semester) => semester.id !== id))
          }
        })
      );
  }
}
