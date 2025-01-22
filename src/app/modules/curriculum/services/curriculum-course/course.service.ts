import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumCourseInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _categories: WritableSignal<CurriculumCourseInterface[] | null> = signal(null);

  get categories(): WritableSignal<CurriculumCourseInterface[] | null> {
    return this._categories;
  }

  createCourse(course:{}): Observable<CurriculumCourseInterface | HttpErrorResponse> {
    return this.http.post<CurriculumCourseInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-course`, course)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateCourse(course: CurriculumCourseInterface) : Observable<CurriculumCourseInterface | HttpErrorResponse> {
    return this.http.put<CurriculumCourseInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-course/${course.id}`, course)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllCourses(): Observable<CurriculumCourseInterface[] | null> {
    return this.http.get<CurriculumCourseInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-course`)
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

  deactivateCourse(id: number, status: boolean): Observable<CurriculumCourseInterface | null> {
    return this.http.get<CurriculumCourseInterface>(`${environment.apiUrl}/v1/curriculum/activate-course/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating course with id', id, error);
          return of(null);
        }),
        tap((course) => {
          const currentCourses = this._categories();
          if(currentCourses && course){
            this._categories.set(currentCourses.map(g => g.id === id ? course : g))
          }
        })
      );
  }

  deleteCourse(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-course/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting course with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._categories();
          if(currentGroups){
            this._categories.set(currentGroups.filter((course) => course.id !== id))
          }
        })
      );
  }
}
