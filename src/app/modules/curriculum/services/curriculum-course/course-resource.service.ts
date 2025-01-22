import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumCourseResourcesInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class CourseResourceService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _courseResources: WritableSignal<CurriculumCourseResourcesInterface[] | null> = signal(null);

  get courseResources(): WritableSignal<CurriculumCourseResourcesInterface[] | null> {
    return this._courseResources;
  }

  createCourseResource(courseResource:{}): Observable<CurriculumCourseResourcesInterface | HttpErrorResponse> {
    return this.http.post<CurriculumCourseResourcesInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-course-resource`, courseResource)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateCourseResource(courseResource: CurriculumCourseResourcesInterface) : Observable<CurriculumCourseResourcesInterface | HttpErrorResponse> {
    return this.http.put<CurriculumCourseResourcesInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-course-resource/${courseResource.id}`, courseResource)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllCourseResources(): Observable<CurriculumCourseResourcesInterface[] | null> {
    return this.http.get<CurriculumCourseResourcesInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-course-resource`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._courseResources.set(null);
          return of(null);
        }),
        tap((data) => {
          this._courseResources.set(data);
        })
      );
  }

  deactivateCourseResource(id: number, status: boolean): Observable<CurriculumCourseResourcesInterface | null> {
    return this.http.get<CurriculumCourseResourcesInterface>(`${environment.apiUrl}/v1/curriculum/activate-course-resource/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating course-resource with id', id, error);
          return of(null);
        }),
        tap((courseResource) => {
          const currentCourseResources = this._courseResources();
          if(currentCourseResources && courseResource){
            this._courseResources.set(currentCourseResources.map(g => g.id === id ? courseResource : g))
          }
        })
      );
  }

  deleteCourseResource(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-course-resource/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting course-resource with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._courseResources();
          if(currentGroups){
            this._courseResources.set(currentGroups.filter((courseResource) => courseResource.id !== id))
          }
        })
      );
  }
}
