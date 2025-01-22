import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {CurriculumCategoryInterface} from "../../interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _categories: WritableSignal<CurriculumCategoryInterface[] | null> = signal(null);

  get categories(): WritableSignal<CurriculumCategoryInterface[] | null> {
    return this._categories;
  }

  createCategory(category:{}): Observable<CurriculumCategoryInterface | HttpErrorResponse> {
    return this.http.post<CurriculumCategoryInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-create-category`, category)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  updateCategory(category: CurriculumCategoryInterface) : Observable<CurriculumCategoryInterface | HttpErrorResponse> {
    return this.http.put<CurriculumCategoryInterface>(`${environment.apiUrl}/v1/curriculum/curriculum-update-category/${category.id}`, category)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }

  loadAllCategories(): Observable<CurriculumCategoryInterface[] | null> {
    return this.http.get<CurriculumCategoryInterface[]>(`${environment.apiUrl}/v1/curriculum/all-curriculum-category`)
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

  deactivateCategory(id: number, status: boolean): Observable<CurriculumCategoryInterface | null> {
    return this.http.get<CurriculumCategoryInterface>(`${environment.apiUrl}/v1/curriculum/activate-category/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating category with id', id, error);
          return of(null);
        }),
        tap((category) => {
          const currentCategories = this._categories();
          if(currentCategories && category){
            this._categories.set(currentCategories.map(g => g.id === id ? category : g))
          }
        })
      );
  }

  deleteCategory(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/curriculum/soft-delete-category/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting category with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._categories();
          if(currentGroups){
            this._categories.set(currentGroups.filter((category) => category.id !== id))
          }
        })
      );
  }
}
