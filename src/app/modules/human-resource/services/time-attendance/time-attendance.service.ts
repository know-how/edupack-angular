import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../../utilities/services/base-crud.service';

@Injectable({
    providedIn: 'root'
})
export class TimeAttendanceService extends BaseCrudService<any, any, any> {

    protected override endpoint: string = '/api/v1/time-attendance';

    constructor() {
        super();
    }
}
