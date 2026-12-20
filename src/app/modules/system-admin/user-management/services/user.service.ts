import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface User {
    id: number;
    username: string;
    email: string;
    enabled: boolean;
    sourceId?: number | null;
    sourceType?: string | null;
    createdDate?: string | null;
    userGroups?: any[];
    groupNames?: string;
}

export interface Employee {
    id: number;
    firstname: string;
    lastname: string;
    employeeNumber: string;
    ecnumber?: string;
    email: string;
}

export interface Student {
    id: number;
    firstname: string;
    lastname: string;
    studentNumber: string;
    email: string;
    applicationStatus?: string;
    pipelineStatus?: string;
}

export interface CreateUserCommand {
    username: string;
    email: string;
    groupIds: number[];
    sourceId: number;
    sourceType: string;
    password?: string;
    confirmPassword?: string;
}

export interface UserAnalytics {
    totalUsers: number;
    activeUsers: number;
    newUsersLast7Days: number;
    totalGroups: number;
}

export interface PagedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private apiUrl = `${environment.apiUrl}/v1/user`;

    constructor(private http: HttpClient) { }

    getAllUsers(): Observable<User[]> {
        return this.http.get<User[]>(`${this.apiUrl}/all-users`);
    }

    getPaginatedUsers(page = 0, size = 10, sort = 'username', order = 'ASC', search = ''): Observable<PagedResponse<User>> {
        const params: any = { page, size, sort, order };
        if (search) params['search'] = search;
        return this.http.get<PagedResponse<User>>(`${this.apiUrl}/v1/users`, { params });
    }

    activateUser(userId: number, status: boolean): Observable<User> {
        return this.http.patch<User>(`${this.apiUrl}/activate-user/${userId}?status=${status}`, {});
    }

    updateUser(userId: number, command: Partial<CreateUserCommand>): Observable<User> {
        return this.http.put<User>(`${this.apiUrl}/update-user/${userId}`, command);
    }

    getProvisionCandidates(): Observable<Employee[]> {
        return this.http.get<Employee[]>(`${environment.apiUrl}/v1/hr/get-all-employees`);
    }

    getStudentProvisionCandidates(): Observable<PagedResponse<Student>> {
        return this.http.get<PagedResponse<Student>>(`${environment.apiUrl}/v1/admission/admission-student`, {
            params: { page: 0, size: 500, sort: 'lastname,asc', applicationStatus: 'Accepted' }
        });
    }

    lock(userId: number): Observable<any> {
        return this.http.patch(`${this.apiUrl}/lock-user/${userId}`, {});
    }

    unlock(userId: number): Observable<any> {
        return this.http.patch(`${this.apiUrl}/unlock-user/${userId}`, {});
    }

    adminResetPassword(userId: number, password: string): Observable<any> {
        return this.http.put(`${this.apiUrl}/update-user/${userId}`, { password, confirmPassword: password });
    }

    resetToDefault(userId: number): Observable<any> {
        return this.http.patch(`${this.apiUrl}/reset-default/${userId}`, {});
    }

    provisionUser(command: CreateUserCommand): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/create-user`, command);
    }
}
