import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {LeaveAttachmentTypeInterface} from "../../leave/interfaces/LeaveAttachmentTypeInterface";
import {PaginationInterface} from "../../../../utilities/interfaces/PaginationInterface";
import {SectionInterface} from "../../hr/interfaces";

@Injectable({
  providedIn: 'root'
})
export class LeaveTypeAttachmentService {

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private _leaveAttachmentTypes: WritableSignal<LeaveAttachmentTypeInterface[] | null> = signal(null);

  constructor() { }

  loadAllLeaveAttachmentsType(): Observable<LeaveAttachmentTypeInterface[] | null> {
    return this.http.get<LeaveAttachmentTypeInterface[]>(`${environment.apiUrl}/v1/hr/leave/all-leave-attachment-types`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error fetching all leave types', error);
          this._leaveAttachmentTypes.set(null);
          return of(null);
        }),
        tap((data) => {
          this._leaveAttachmentTypes.set(data);
        })
      );
  }

  getLeaveAttachmentTypesPage(
    page: number,
    size: number,
    searchQuery: string,
    sort: string[] // e.g., ['id', 'asc'] or ['documentName', 'desc']
  ): Observable<PaginationInterface<LeaveAttachmentTypeInterface>> {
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


    return this.http.get<PaginationInterface<LeaveAttachmentTypeInterface>>(`${environment.apiUrl}/v1/hr/leave/all-leave-attachment-types-pageable`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  creatLeaveAttachmentType(leaveAttachmentType:{}): Observable<LeaveAttachmentTypeInterface| HttpErrorResponse> {
    return this.http.post<LeaveAttachmentTypeInterface>(`${environment.apiUrl}/v1/hr/leave/create-leave-attachment-type`, leaveAttachmentType)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error creating leave type', error);
          return throwError(()=>error)
        })
      );
  }

  updateLeaveAttachmentType(leaveAttachment: {}, id: number): Observable<LeaveAttachmentTypeInterface | HttpErrorResponse> {
    return this.http.put<LeaveAttachmentTypeInterface>(`${environment.apiUrl}/v1/hr/leave/update-leave-attachment-type/${id}`, leaveAttachment)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error updating leave attachment type', error);
          return throwError(()=>error)
        })
      );
  }

  deactivateLeaveAttachmentType(id: number, status: boolean): Observable<LeaveAttachmentTypeInterface | null> {
    return this.http.get<LeaveAttachmentTypeInterface>(`${environment.apiUrl}/v1/hr/leave/activate-leave-attachment-type/${id}/${status}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Error deactivating leave attachment with id', id, error);
          return of(null);
        }),
        tap((leaveAttachmentType) => {
          const currentLeaveAttachmentType = this._leaveAttachmentTypes();
          if(currentLeaveAttachmentType && leaveAttachmentType){
            this._leaveAttachmentTypes.set(currentLeaveAttachmentType.map(g => g.id === id ? leaveAttachmentType : g))
          }
        })
      );
  }

  deleteLeaveAttachmentType(id: number): Observable<boolean> {
    return this.http.delete<any>(`${environment.apiUrl}/v1/hr/leave/soft-delete-leave-attachment/${id}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          return of(false);
        }),
        tap(() => {
          const currentGroups = this._leaveAttachmentTypes();
          if(currentGroups){
            this._leaveAttachmentTypes.set(currentGroups.filter((leaveAttachmentType) => leaveAttachmentType.id !== id))
          }
        })
      );
  }

  // Generic error handler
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
