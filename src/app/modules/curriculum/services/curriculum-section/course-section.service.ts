import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumCourseSectionInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class CourseSectionService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _sections: WritableSignal<CurriculumCourseSectionInterface[] | null> = signal(null);

  get sections(): WritableSignal<CurriculumCourseSectionInterface[] | null> {
    return this._sections;
  }

  createSection(section:{}): Observable<CurriculumCourseSectionInterface | HttpErrorResponse> {
    return this.http.post<CurriculumCourseSectionInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-section`, section)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateSection(section: CurriculumCourseSectionInterface) : Observable<CurriculumCourseSectionInterface | HttpErrorResponse> {
    return this.http.put<CurriculumCourseSectionInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-section/${section.id}`, section)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllSections(): Observable<CurriculumCourseSectionInterface[] | null> {
    return this.http.get<CurriculumCourseSectionInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-section`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._sections.set(null);
          return of(null);
        }),
        tap((data) => {
          this._sections.set(data);
        })
      );
  }

  deactivateSection(id: number, status: boolean): Observable<CurriculumCourseSectionInterface | null> {
    return this.http.get<CurriculumCourseSectionInterface>(`${environment.apiUrl}/v1/curriculum/activate-section/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating section with id', id, error);
          return of(null);
        }),
        tap((section) => {
          const currentSections = this._sections();
          if(currentSections && section){
            this._sections.set(currentSections.map(g => g.id === id ? section : g))
          }
        })
      );
  }

  deleteSection(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-section/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting section with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._sections();
          if(currentGroups){
            this._sections.set(currentGroups.filter((section) => section.id !== id))
          }
        })
      );
  }
}
