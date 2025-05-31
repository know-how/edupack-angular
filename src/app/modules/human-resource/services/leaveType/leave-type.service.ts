import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {LeaveTypeInterface} from "../../leave/interfaces/LeaveTypeInterface";
import {PaginationInterface} from "../../../../shared/interfaces/PaginationInterface";
import {LeaveAttachmentTypeInterface} from "../../leave/interfaces/LeaveAttachmentTypeInterface";

@Injectable({
  providedIn: 'root'
})
export class LeaveTypeService {

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _leaveTypes: WritableSignal<LeaveTypeInterface[] | null> = signal(null);

  constructor() { }

  loadAllLeaveTypes(): Observable<LeaveTypeInterface[] | null> {
    return this.http.get<LeaveTypeInterface[]>(`${environment.apiUrl}/v1/hr/leave/all-leave-types`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all leave types', error);
          this._leaveTypes.set(null);
          return of(null);
        }),
        tap((data) => {
          this._leaveTypes.set(data);
        })
      );
  }

  getLeaveTypesPage(
    page: number,
    size: number,
    searchQuery: string,
    sort: string[] // e.g., ['id', 'asc'] or ['documentName', 'desc']
  ): Observable<PaginationInterface<LeaveTypeInterface>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (searchQuery && searchQuery.trim() !== '') {
      params = params.set('searchQuery', searchQuery.trim());
    }

    // Add sort parameters
    // Spring expects sort as multiple 'sort' params: ?sort=field1,dir1&sort=field2,dir2
    // Or a single 'sort' param for one field: ?sort=field,dir
    // The backend expects String[] sort, which means multiple 'sort' parameters are fine.
    // So, if sort is ['id', 'asc'], params.append('sort', 'id,asc')
    if (sort && sort.length === 2 && sort[0] && sort[1]) {
      params = params.append('sort', `${sort[0]},${sort[1]}`);
    } else {
      // Fallback or default sort if currentSort is not properly set
      params = params.append('sort', 'id,asc');
    }


    return this.http.get<PaginationInterface<LeaveTypeInterface>>(`${environment.apiUrl}/v1/hr/leave/all-leave-types-pageable`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  creatLeaveType(leaveType:{}): Observable<LeaveTypeInterface| HttpErrorResponse> {
    console.log(leaveType)
      return this.http.post<LeaveTypeInterface>(`${environment.apiUrl}/v1/hr/leave/create-leave-type`, leaveType)
        .pipe(
          catchError((error: HttpErrorResponse) => {
            console.error('Error creating leave type', error);
            return throwError(()=>error)
          })
      );
  }

  deactivateLeaveType(id: number, status: boolean): Observable<LeaveTypeInterface | null> {
    return this.http.get<LeaveTypeInterface>(`${environment.apiUrl}/v1/hr/leave/activate-leave-type/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating job category with id', id, error);
          return of(null);
        }),
        tap((leaveType) => {
          const currentLeaveType = this._leaveTypes();
          if(currentLeaveType && leaveType){
            this._leaveTypes.set(currentLeaveType.map(g => g.id === id ? leaveType : g))
          }
        })
      );
  }

  deleteLeaveType(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/leave/soft-delete-leave-type/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._leaveTypes();
          if(currentGroups){
            this._leaveTypes.set(currentGroups.filter((leaveType) => leaveType.id !== id))
          }
        })
      );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      if (error.error && error.error.message) {
        errorMessage = `Server Error: ${error.error.message}`;
      }
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
