import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { BaseCrudService, CrudActions } from '../../../../utilities/services/base-crud.service';

export interface TimetableEntry {
    id?: number;
    curriculumClassId: number;
    dayOfWeek: string;
    startTime: string; // "10:00:00"
    endTime: string;   // "11:00:00"
    venue: string;
    curriculumClass?: any; // To hold nested object if info needed
}

@Injectable({
    providedIn: 'root'
})
export class TimetableService extends BaseCrudService<TimetableEntry, {}, {}> {
    protected override endpoint = '/api/v1/curriculum/timetable';

    protected override actions: CrudActions = {
        ...this.actions,
        create: '',
        update: '',
        delete: '',
        findAll: 'all',
        findById: ''
    };

    constructor() {
        super();
    }

    getEntriesForClass(classId: number): Observable<TimetableEntry[]> {
        return this.http.get<TimetableEntry[]>(`${environment.apiUrl}${this.endpoint}/class/${classId}`);
    }
}
