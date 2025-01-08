import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {Group} from "../../interfaces/group";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class GroupService {

  constructor() { }

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _groups: WritableSignal<Group[] | null> = signal(null);

  get groups(): WritableSignal<Group[] | null> {
    return this._groups;
  }

  loadAllGroups(): Observable<Group[] | null> {
    return this.http.get<Group[]>(`${environment.apiUrl}/v1/groups/all`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all groups', error);
          this._groups.set(null);
          return of(null);
        }),
        tap((data) => {
          this._groups.set(data);
        })
      );
  }

  getGroupById(id: number): Observable<Group | null> {
    return this.http.get<Group>(`${environment.apiUrl}/v1/groups/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching group with id', id, error);
          return of(null);
        })
      );
  }

  createGroup(group:{}): Observable<Group | HttpErrorResponse> {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<Group>(`${environment.apiUrl}/v1/groups/create-group`, group, { headers })
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating group', error);
          return throwError(()=>error)
        })
      );
  }
  editGroup(id:number, group: Group): Observable<Group | null> {
    return this.http.put<Group>(`${environment.apiUrl}/v1/groups/${id}`, group)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error editing group with id', id, error);
          return of(null);
        })
      );
  }

  deleteGroup(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/groups/delete-group/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deleting group with id', id, error);
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._groups();
          if(currentGroups){
            this._groups.set(currentGroups.filter((group) => group.id !== id))
          }
        })
      );
  }

  deactivateGroup(id: number, status: boolean): Observable<Group | null> {
    return this.http.get<Group>(`${environment.apiUrl}/v1/groups/activate-group/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating group with id', id, error);
          return of(null);
        }),
        tap((group) => {
          const currentGroups = this._groups();
          if(currentGroups && group){
            this._groups.set(currentGroups.map(g => g.id === id ? group : g))
          }
        })
      );
  }
}
