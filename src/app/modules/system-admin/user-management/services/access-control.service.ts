import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface SystemRoute {
    id?: number;
    module: string;
    method: string;
    path: string;
    name: string;
    functionName: string;
    status?: string;
    enabled?: boolean;
}

export interface UserGroup {
    id: number;
    name: string;
    active?: boolean;
    deleted?: boolean;
}

export interface RouteView {
    id: number;
    name: string;
    method: string;
    path: string;
    functionName?: string;
    status?: string;
    enabled?: boolean;
}

export interface ModuleRoutes {
    module: string;
    routes: RouteView[];
}

export interface ModuleSyncResult {
    modules: number;
    routes: number;
    skipped: number;
}

@Injectable({
    providedIn: 'root'
})
export class AccessControlService {

    private baseUrl = `${environment.apiUrl}/v1/access-control`;
    private groupsUrl = `${environment.apiUrl}/v1/groups`;

    constructor(private http: HttpClient) { }

    // --- Assigned route catalogue (user-specific; never cached across sessions) ---
    getSystemRoutes(): Observable<SystemRoute[]> {
        return this.http.get<SystemRoute[]>(`${this.baseUrl}/functions`);
    }

    syncModulePermissions(): Observable<ModuleSyncResult> {
        return this.http.post<ModuleSyncResult>(`${this.baseUrl}/modules/sync`, {});
    }

    // --- Routes grouped by module (group creation) ---
    getRouteCatalogue(): Observable<ModuleRoutes[]> {
        return this.http.get<ModuleRoutes[]>(`${this.baseUrl}/routes/tree`);
    }

    // --- Groups ---
    getAllGroups(): Observable<UserGroup[]> {
        return this.http.get<UserGroup[]>(`${this.groupsUrl}/all`);
    }

    createGroup(name: string, routeIds: number[]): Observable<UserGroup> {
        return this.http.post<UserGroup>(`${this.groupsUrl}/create-group`, { name, routeIds });
    }

    updateGroup(id: number, name: string, routeIds: number[]): Observable<UserGroup> {
        return this.http.put<UserGroup>(`${this.groupsUrl}/update-group/${id}`, { id, name, routeIds });
    }

    deleteGroup(id: number): Observable<void> {
        return this.http.delete<void>(`${this.groupsUrl}/delete-group/${id}`);
    }

    getGroupRoutes(groupId: number): Observable<RouteView[]> {
        return this.http.get<RouteView[]>(`${this.groupsUrl}/${groupId}/routes`);
    }

    setGroupRoutes(groupId: number, routeIds: number[]): Observable<UserGroup> {
        return this.http.put<UserGroup>(`${this.groupsUrl}/${groupId}/routes`, routeIds);
    }

    // --- User assignment ---
    assignUserGroups(userId: number, groupIds: number[]): Observable<any> {
        return this.http.patch(`${this.baseUrl}/assign-user-groups`, { userId, groupIds });
    }

    getUserGroups(userId: number): Observable<UserGroup[]> {
        return this.http.get<UserGroup[]>(`${this.baseUrl}/user-groups/${userId}`);
    }
}
