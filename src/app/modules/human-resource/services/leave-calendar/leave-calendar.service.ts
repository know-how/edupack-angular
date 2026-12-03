import { Injectable } from '@angular/core';
import {BaseCrudService, CrudActions} from "../../../../utilities/services/base-crud.service";
import {HumanResourceLeaveCalendar} from "../../leave/interfaces/HumanResourceLeaveCalendarInterface";

@Injectable({
  providedIn: 'root'
})
export class LeaveCalendarService extends BaseCrudService<HumanResourceLeaveCalendar, {}, {}>{
  protected override endpoint = '/v1/hr/leave';

  protected override actions: CrudActions = {
    ...this.actions,
    findAll: 'all-leave-carry-overs',
    create: 'create-leave-carry-over',
    update: 'update-leave-carry-over',
    findById: 'get-leave-carry-over-by-id',
    delete: 'delete-leave-carry-over',
  };

  constructor() {
    super();
  }
}
