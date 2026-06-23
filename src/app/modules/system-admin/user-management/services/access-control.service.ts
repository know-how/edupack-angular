import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface Authority {
    id: number;
    name: string;
    route?: any[];
}

export interface UserGroup {
    id: number;
    name: string;
    active?: boolean;
    deleted?: boolean;
    roles?: GroupRole[];
}

export interface GroupRole {
    id: number;
    name: string;
    description?: string;
    authorities?: Authority[];
}

export interface GroupAuthority {
    id: number;
    userGroup: UserGroup;
    authority: Authority;
}

export interface UserAuthority {
    id: number;
    user: any;
    authority: Authority;
}

@Injectable({
    providedIn: 'root'
})
export class AccessControlService {

    private baseUrl = `${environment.apiUrl}/v1/access-control`;
    private groupsUrl = `${environment.apiUrl}/v1/groups`;

    constructor(private http: HttpClient) { }

    // --- Authorities ---
    getAllAuthorities(): Observable<Authority[]> {
        return this.http.get<Authority[]>(`${this.baseUrl}/authorities/all`);
    }

    // --- Groups ---
    getAllGroups(): Observable<UserGroup[]> {
        return this.http.get<UserGroup[]>(`${this.groupsUrl}/all`);
    }

    createGroup(name: string): Observable<UserGroup> {
        return this.http.post<UserGroup>(`${this.groupsUrl}/create-group`, { name });
    }

    updateGroup(id: number, name: string): Observable<UserGroup> {
        return this.http.put<UserGroup>(`${this.groupsUrl}/update-group/${id}`, { id, name });
    }

    deleteGroup(id: number): Observable<void> {
        return this.http.delete<void>(`${this.groupsUrl}/delete-group/${id}`);
    }

    changeUserGroup(userId: number, groupId: number): Observable<any> {
        return this.http.patch(`${this.baseUrl}/assign-user-to-group`, { userId, groupId });
    }

    getGroupRoles(groupId: number): Observable<GroupRole[]> {
        return this.http.get<GroupRole[]>(`${this.groupsUrl}/${groupId}/roles`);
    }

    assignRolesToGroup(groupId: number, roleIds: number[]): Observable<UserGroup> {
        return this.http.post<UserGroup>(`${this.groupsUrl}/${groupId}/roles`, { roleIds });
    }

    removeGroupRoles(groupId: number, roleIds: number[]): Observable<UserGroup> {
        return this.http.patch<UserGroup>(`${this.groupsUrl}/${groupId}/roles/remove`, roleIds);
    }

    // --- Group Authorities ---
    getGroupAuthorities(groupId: number): Observable<GroupAuthority[]> {
        return this.http.get<GroupAuthority[]>(`${this.baseUrl}/group-authorities/by-group/${groupId}/all`);
    }

    assignAuthoritiesToGroup(groupId: number, authorityIds: number[]): Observable<GroupAuthority[]> {
        return this.http.post<GroupAuthority[]>(`${this.baseUrl}/group-authorities/bundled`, {
            groupId,
            authorityIds
        });
    }

    removeGroupAuthorities(groupAuthorityIds: number[]): Observable<void> {
        return this.http.patch<void>(`${this.baseUrl}/group-authorities/bundled`, groupAuthorityIds);
    }

    // --- User Authorities ---
    getUserAuthorities(userId: number): Observable<UserAuthority[]> {
        return this.http.get<UserAuthority[]>(`${this.baseUrl}/user-authorities/by-user/${userId}/all`);
    }

    assignAuthoritiesToUser(userId: number, authorityIds: number[]): Observable<UserAuthority[]> {
        return this.http.post<UserAuthority[]>(`${this.baseUrl}/user-authorities/bundled`, {
            userId,
            authorityIds
        });
    }

    removeUserAuthorities(userAuthorityIds: number[]): Observable<void> {
        return this.http.patch<void>(`${this.baseUrl}/user-authorities/bundled`, userAuthorityIds);
    }
}
