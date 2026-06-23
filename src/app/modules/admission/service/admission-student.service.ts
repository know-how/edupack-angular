import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../utilities/services/base-crud.service';
import { AdmissionStudentInterface } from '../interfaces/admission-student.interface';

@Injectable({
    providedIn: 'root'
})
export class AdmissionStudentService extends BaseCrudService<AdmissionStudentInterface, AdmissionStudentInterface, AdmissionStudentInterface> {
    protected override endpoint = '/api/v1/admissions/students';

    constructor() {
        super();
    }
}
