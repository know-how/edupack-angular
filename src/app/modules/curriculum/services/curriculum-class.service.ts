import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { CurriculumClassInterface } from '../interfaces/curriculum-class-interface';

@Injectable({
    providedIn: 'root'
})
export class CurriculumClassService extends BaseCrudService<CurriculumClassInterface, {}, {}> {
    protected override endpoint = '/api/v1/curriculum/classes';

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
