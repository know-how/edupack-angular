import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { log } from '@angular-devkit/build-angular/src/builders/ssr-dev-server';
import { SemesterInterface } from '../interfaces/SemesterInterface';

@Injectable({
  providedIn: 'root'
})
export class AdmissionService {

  private baseApiUrl = "http://localhost:8181/v1/"
  constructor(private http: HttpClient) { }

  getSemesters(): Observable<SemesterInterface[]> {
    return this.http.get<SemesterInterface[]>(this.baseApiUrl + 'admission/admission-semester/all-admission-semester')
      .pipe(
        map((data) => {
          return data
        })
      )
  }

  getSemestersSearch(page: number = 0, size: number = 10, query: string = ''): Observable<any> {
    return this.http.get<any>(`${this.baseApiUrl}admission/admission-semester/params?page=${page}&size=${size}&query=${query}`);
  }

  createSemester(data: any): Observable<any> {
    console.log(data);
    return this.http.post<SemesterInterface>(this.baseApiUrl + 'admission/admission-create-semester', data);
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      return of(result as T);
    }
  }
}
