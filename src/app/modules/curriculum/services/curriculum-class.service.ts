import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../utilities/services/base-crud.service';
import { CurriculumClassInterface } from '../interfaces/curriculum-class-interface';

@Injectable({
    providedIn: 'root'
})
export class CurriculumClassService extends BaseCrudService<CurriculumClassInterface, {}, {}> {
    protected override endpoint = '/api/v1/curriculum/classes';

    constructor() {
        super();
    }
}
