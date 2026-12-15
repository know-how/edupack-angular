import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from "../../../../utilities/services/base-crud.service";
import { EmployeeAssetInterface } from "../../hr/interfaces";

@Injectable({ providedIn: 'root' })
export class AssetService extends BaseCrudService<EmployeeAssetInterface, {}, {}> {

  protected override endpoint = '/v1/hr/assets';

  protected override actions: CrudActions = {
    ...this.actions,
    getPage: 'pageable',
    create: 'create',
    update: 'update',
    findById: '',
    findAll: 'all',
    softDelete: 'soft-delete',
    delete: 'soft-delete',
    activate: '',
  };

  constructor() {
    super();
  }
}
