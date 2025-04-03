import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {Observable, of, tap} from "rxjs";
import {GradeInterface} from "../../modules/human-resource/hr/interfaces";
import {environment} from "../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {JobVacantInterface} from "../../modules/human-resource/recruitment/interfaces";

@Injectable({
  providedIn: 'root'
})
export class FileService {
  private readonly http = inject(HttpClient);

  constructor() { }

  getFile(filename: string, directory: string): Observable<File | null> {
    return this.http.get<File>(`${environment.apiUrl}/v1/system-files/${directory}/${filename}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all job vacancies', error);
          return of(null);
        }),
        tap((data) => {
          return data;
        })
      );
  }

}
