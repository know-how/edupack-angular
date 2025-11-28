import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities";
import {HolidayInterface} from "../../interfaces/HolidayInterface";
import {Observable} from "rxjs";
import {catchError} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class HolidayService extends BaseCrudService<HolidayInterface, any, any>{
  protected override endpoint: string="/v1/parameters/holidays";

  protected override actions: CrudActions = {
    // Maps to the /create-holiday endpoint for adding a new holiday.
    create: 'create-holiday',
    // Maps to the /update-holiday/{holidayId} endpoint for updating an existing holiday.
    update: 'update-holiday',
    // Maps to the /all-holidays endpoint for fetching all records.
    findAll: 'all-holidays',
    // Maps to the /all-holidays-pageable endpoint for fetching paginated data.
    getPage: 'all-holidays-pageable',
    // Maps to the /activate-holiday/{holidayId}/{status} endpoint.
    activate: 'activate-holiday',
    // Maps to the /get-holiday-by-id/{holidayId} endpoint to retrieve a single holiday.
    findById: 'get-holiday-by-id',
    // Maps to the /delete-holiday/{holidayId} endpoint for permanent deletion.
    delete: 'delete-holiday',
    // Maps to the /soft-delete-holiday/{holidayId} endpoint for a soft delete.
    softDelete: 'soft-delete-holiday',
  };

  constructor() {
    super();
  }

  getHolidays(year: number): Observable<HolidayInterface[]> {
    return this.http.get<HolidayInterface[]>(this.getUrl(`holidays-by-year`,year)).pipe(
      catchError(this.handleError)
    );
  }
}
