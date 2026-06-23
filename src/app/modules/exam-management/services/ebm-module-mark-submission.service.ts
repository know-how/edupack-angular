import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../../utilities/services/base-crud.service';
import { EBMModuleMarkSubmissionInterface } from '../../interfaces';

@Injectable({
    providedIn: 'root'
})
export class EBMModuleMarkSubmissionService extends BaseCrudService<EBMModuleMarkSubmissionInterface, {}, {}> {

    protected override endpoint = '/api/v1/ebm/submissions';

    protected override actions: CrudActions = {
        ...this.actions,
        getPage: '',
        create: '',
        update: '',
        findById: '',
        findAll: 'all',
        softDelete: '',
        delete: 'hard',
        activate: 'activate',
    };

    constructor() {
        super();
    }
}
