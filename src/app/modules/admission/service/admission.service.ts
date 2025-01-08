import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {catchError, map, Observable, of, tap} from 'rxjs';
import {log} from '@angular-devkit/build-angular/src/builders/ssr-dev-server';
import {SemesterInterface} from '../interfaces/SemesterInterface';

@Injectable({
  providedIn: 'root'
})
export class AdmissionService {

  private baseApiUrl = "http://localhost:8181/v1/"
  constructor(private http: HttpClient) {}

  getSemesters(): Observable<SemesterInterface[]>{
    return this.http.get<SemesterInterface[]>(this.baseApiUrl+'admission/admission-semester/all')
      .pipe(
        map((data)=> {
          return data
        })
        // tap(_=> console.log(`fetch data from ${this.baseApiUrl}`)),
        // catchError(this.handleError('getSemesters'))
      )
  }

  createSemester(data: any): Observable<any>{
    console.log(data);
    return this.http.post<SemesterInterface>(this.baseApiUrl + 'admission/admission-create-semester', data);
  }

  private handleError<T>(operation = 'operation', result?: T){
    return (error: any): Observable<T> =>{
      return of(result as T);
    }
  }
}
