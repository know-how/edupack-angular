import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../../utilities/services/base-crud.service';
import { ExamManagementExamInterface } from '../../interfaces';

@Injectable({
    providedIn: 'root'
})
export class ExamManagementExamService extends BaseCrudService<ExamManagementExamInterface, {}, {}> {

    protected override endpoint = '/api/v1/exam/exams';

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
