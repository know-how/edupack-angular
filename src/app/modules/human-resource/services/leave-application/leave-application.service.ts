import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from "../../../../utilities/services/base-crud.service";
import { LeaveApplicationInterface } from "../../leave/interfaces/LeaveApplicationInterface";

@Injectable({ providedIn: 'root' })
export class LeaveApplicationService extends BaseCrudService<LeaveApplicationInterface, {}, {}> {

  protected override endpoint = '/v1/hr/leave';

  protected override actions: CrudActions = {
    ...this.actions,
    getPage: 'all-leave-applications-pageable',
    create: 'create-leave-application',
    update: 'update-leave-application',
    findById: 'get-leave-application-by-id',
    findAll: 'all-leave-applications',
    softDelete: 'soft-delete-leave-application',
    delete: 'delete-leave-application',
    activate: 'activate-leave-application',
  };

  constructor() {
    super();
  }
}
