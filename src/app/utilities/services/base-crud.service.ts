import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders, HttpParams} from "@angular/common/http";
import {environment} from "../../../environments/environment.development";
import {map, Observable, throwError} from "rxjs";
import {PaginationInterface} from "../interfaces/PaginationInterface";
import {catchError} from "rxjs/operators";
import {Router} from "@angular/router";


// --- NEW: Interface for our action names ---
export interface CrudActions {
  getPage: string;
  findAll: string;
  findById: string;
  create: string;
  update: string;
  activate: string;
  softDelete: string;
  delete: string;
}

// @Injectable({
//   providedIn: 'root'
// })
// T = The main entity interface (e.g., PayrollPayTaxInterface)
// C = The interface for the create command/DTO
// U = The interface for the update command/DTO (can be the same as C)
export abstract class BaseCrudService<T extends { id?: number | null }, C, U> {

  protected readonly http = inject(HttpClient);
  protected readonly router = inject(Router);
  protected  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  protected actions: CrudActions = {
    getPage: 'pageable',
    findAll: 'all',
    findById: '', // findById will use the base endpoint + ID
    create: 'create',
    update: 'update',
    activate: 'activate',
    softDelete: 'soft-delete',
    delete: 'delete'
  };
  constructor() { }

  // The specific API endpoint path for the resource (e.g., '/v1/hr/payroll/time-off')
  // This MUST be provided by the child class.
  protected abstract endpoint: string;

  /**
   * Constructs the full API URL for a given action and optional parameters.
   * @param action The specific action endpoint (e.g., 'create-leave-type').
   * @param params Additional path parameters (e.g., an ID).
   */
  protected getUrl(action: string, ...params: (string | number)[]): string {
    const segments = [action, ...params]
      .filter(part => part !== null && part !== undefined && `${part}`.length > 0)
      .join('/');
    const base = `${environment.apiUrl}${this.endpoint}`;
    const url = segments ? `${base}/${segments}` : base;
    // Collapse accidental double slashes while preserving the scheme's '://'.
    // Never leave a trailing slash: Spring MVC does not match /resource/ to
    // a @PostMapping("/resource") handler.
    return url.replace(/([^:])\/{2,}/g, '$1/').replace(/\/+$/, '');
  }

  // --- STANDARD CRUD METHODS ---

  /**
   * Fetches a paginated list of items.
   * @param page The page number.
   * @param size The number of items per page.
   * @param searchQuery An optional search term.
   * @param sort An array for sorting, e.g., ['name', 'asc'].
   */
  getPage(
    page: number,
    size: number,
    searchQuery: string,
    sort: string[]
  ): Observable<PaginationInterface<T>> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString());
    if (searchQuery) params = params.set('searchQuery', searchQuery);
    params = params.append('sort', sort.length === 2 ? `${sort[0]},${sort[1]}` : 'id,asc');

    console.log("url is::: " +this.getUrl(this.actions.getPage))

    return this.http.get<PaginationInterface<T>>(this.getUrl(this.actions.getPage), { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Fetches a single item by its ID.
   * @param id The ID of the item.
   */
  findById(id: number): Observable<T> {
    // findById is special, it doesn't need an action name, just the ID
    return this.http.get<T>(this.getUrl(this.actions.findById, id)).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Fetches all items without pagination.
   */
  findAll(): Observable<T[]> {
    return this.http.get<T[]>(this.getUrl(this.actions.findAll)).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Creates a new item.
   * @param createCommand The data transfer object for creation.
   */
  create(createCommand: C): Observable<T> {
    return this.http.post<T>(this.getUrl(this.actions.create), createCommand).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Updates an existing item.
   * @param id The ID of the item to update.
   * @param updateCommand The data transfer object for the update.
   */
  update(id: number, updateCommand: U): Observable<T> {
    return this.http.put<T>(this.getUrl(this.actions.update, id), updateCommand).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Activates or deactivates an item.
   * @param id The ID of the item.
   * @param status The new status (true for activate, false for deactivate).
   */
  activateOrDeactivate(id: number, status: boolean): Observable<T> {
    return this.http.get<T>(this.getUrl(this.actions.activate, id, status ? 'true' : 'false')).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Performs a soft delete on an item.
   * @param id The ID of the item to delete.
   */
  softDelete(id: number): Observable<void> {
    return this.http.delete<void>(this.getUrl(this.actions.softDelete, id)).pipe(
      map(() => void 0),
      catchError(this.handleError)
    );
  }

  /**
   * Performs a hard delete on an item.
   * @param id The ID of the item to delete.
   */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.getUrl(this.actions.delete, id)).pipe(
      map(() => void 0), // Map to void on success
      catchError(this.handleError)
    );
  }

  // --- ERROR HANDLING ---

  /**
   * A centralized error handler.
   * @param error The HttpErrorResponse.
   */
  protected handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.error && error.error.message) {
        errorMessage = error.error.message;
      } else {
        errorMessage = `Server returned code: ${error.status}, error message is: ${error.message}`;
      }
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
