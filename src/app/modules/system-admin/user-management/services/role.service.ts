import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface RoleAuthority {
    id: number;
    name: string;
    route?: any[];
}

export interface Role {
    id: number;
    name: string;
    description: string;
    authorities: RoleAuthority[];
}

export interface SaveRoleRequest {
    name: string;
    description: string;
    authorityIds: number[];
}

@Injectable({
    providedIn: 'root'
})
export class RoleService {

    private apiUrl = `${environment.apiUrl}/api/roles`;

    constructor(private http: HttpClient) { }

    getAllRoles(): Observable<Role[]> {
        return this.http.get<Role[]>(this.apiUrl);
    }

    createRole(role: SaveRoleRequest): Observable<Role> {
        return this.http.post<Role>(this.apiUrl, role);
    }

    updateRole(id: number, role: SaveRoleRequest): Observable<Role> {
        return this.http.put<Role>(`${this.apiUrl}/${id}`, role);
    }

    deleteRole(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
