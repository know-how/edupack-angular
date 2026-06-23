import { Injectable } from '@angular/core';
import { BaseCrudService } from '../../../utilities/services/base-crud.service';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class RoleService extends BaseCrudService<any, any, any> {

    protected get endpoint(): string {
        return '/api/roles';
    }

    protectedActions = {
        getPage: '',
        findAll: '',
        findById: '',
        create: '',
        update: '',
        activate: '',
        softDelete: '',
        delete: ''
    };

    protected override actions = this.protectedActions;
}
