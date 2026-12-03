import { Injectable } from '@angular/core';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { Campus } from '../interfaces/campus.interface';

@Injectable({
    providedIn: 'root'
})
export class CampusService extends BaseCrudService<Campus, Campus, Campus> {
    protected override endpoint = '/api/parameters/campuses';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all', // GET /all
        create: '', // POST /
        findById: '', // GET /{id}
        update: '', // PUT /{id}
        delete: '' // DELETE /{id}
    };

    constructor() {
        super();
    }
}
