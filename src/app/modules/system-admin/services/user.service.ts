import { Injectable, inject } from '@angular/core';
import { BaseCrudService } from '../../../utilities/services/base-crud.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class UserService extends BaseCrudService<any, any, any> {

    // BaseCrudService uses inject(), so no constructor needed for http

    protected get endpoint(): string {
        return '/v1/user';
    }

    lock(userId: number) {
        return this.http.patch(`${environment.apiUrl}${this.endpoint}/lock-user/${userId}`, {});
    }

    unlock(userId: number) {
        return this.http.patch(`${environment.apiUrl}${this.endpoint}/unlock-user/${userId}`, {});
    }

    adminResetPassword(userId: number, newPassword: string) {
        return this.http.post(`${environment.apiUrl}${this.endpoint}/admin-reset-password`, { userId, newPassword });
    }

    // Define as property, NOT accessor, to match BaseCrudService
    protectedActions = {
        getPage: 'pageable',
        findAll: 'all-users',
        findById: 'get-user',
        create: 'create-user',
        update: 'update-user',
        activate: 'activate-user',
        softDelete: 'soft-delete-user',
        delete: 'delete-user'
    };

    // Override the actions property from BaseCrudService if it exists there
    protected override actions = this.protectedActions;
}
