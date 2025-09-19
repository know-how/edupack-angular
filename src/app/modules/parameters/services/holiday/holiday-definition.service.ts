import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities";
import {HolidayDefinitionInterface} from "../../interfaces/HolidayDefinitionInterface";

@Injectable({
  providedIn: 'root'
})
export class HolidayDefinitionService extends BaseCrudService<HolidayDefinitionInterface, {}, {}>{
  protected override endpoint: string="/v1/parameters/holidays-definition";

  protected override actions: CrudActions = {
    // Maps to the /all-pageable endpoint for fetching paginated data.
    getPage: 'all-pageable',
    // Both create and update operations are consolidated into a single '/save' endpoint.
    create: 'save',
    update: 'save',
    // Maps to the /get-by-id endpoint to retrieve a single holiday definition.
    findById: 'get-by-id',
    // Maps to the /all-holiday-definitions endpoint for fetching all records.
    findAll: 'all-holiday-definitions',
    // Maps to the /activate/{holidayId}/{status} endpoint.
    activate: 'activate',
    // Maps to the /delete/{holidayId} endpoint for permanent deletion.
    delete: 'delete',
    // Maps to the /soft-delete/{holidayId} endpoint for a soft delete.
    softDelete: 'soft-delete',
  };

  constructor() {
    super();
  }
}
