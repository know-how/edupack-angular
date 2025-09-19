import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpParams} from "@angular/common/http";
import {Router} from "@angular/router";
import {EmployeeInterface} from "../../hr/interfaces";
import {Observable, of, tap, throwError} from "rxjs";
import {environment} from "../../../../../environments/environment.development";
import {catchError} from "rxjs/operators";
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";

@Injectable({
  providedIn: 'root'
})
export class EmployeeService extends BaseCrudService<EmployeeInterface, {}, {}>{

  protected override endpoint ='/v1/hr';
  protected override actions: CrudActions = {
    ...this.actions, // Start with the defaults
    getPage: 'employees/paginated',
    create: 'create-employee',
    update: 'update',
    findById: 'get-employee-by-id',
    findAll: 'get-all-employees',
    softDelete: 'soft-delete-employee',
    delete: 'delete-employee',
    // changeStatus: 'employee', // Assuming this is a specific action for toggling status
    // updateMyAccount: 'my-account',
    // getProfile: 'profile',
  };
  constructor() {
    super();
  }

  /**
   * Fetches a paginated list of employees with dynamic filters.
   * @param page The page number (0-indexed).
   * @param size The number of items per page.
   * @param filters An object containing filter key-value pairs.
   * Example: { searchQuery: 'john', 'department.name': 'IT' }
   * @param sort An array with the sort field and direction.
   */
  deepFilter(page: number, size: number, filters: { [key: string]: any }, sort: string[]): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    // Add sort parameters
    if (sort && sort.length === 2) {
      params = params.set('sort', `${sort[0]},${sort[1]}`);
    }

    // Iterate over the filters object and add each filter as a query parameter.
    // This is the key change to support dynamic filtering, including deep filters.
    for (const key in filters) {
      if (filters.hasOwnProperty(key) && filters[key]) {
        params = params.set(key, filters[key]);
      }
    }

    // Construct the full URL with the parameters.
    // The backend should be configured to parse these parameters correctly.
    // For a filter like 'department.name', the backend would need to handle this key
    // to build a join query on the 'department' relationship.
    console.log('Final URL with params:', `${environment.apiUrl}${this.endpoint}/all-employees-pageable`, params.toString());

    return this.http.get<any>(`${environment.apiUrl}${this.endpoint}/all-employees-pageable`, { params });

  }

}
