import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

export interface User {
    id: number;
    username: string;
    email: string;
    enabled: boolean;
    role?: any;
    userGroup?: any;
}

export interface Employee {
    id: number;
    firstname: string;
    lastname: string;
    employeeNumber: string;
    email: string;
}

export interface CreateUserCommand {
    username: string;
    email: string;
    roleId: number;
    sourceId: number;
    sourceType: string;
    password?: string;
    confirmPassword?: string;
}

export interface UserAnalytics {
    totalUsers: number;
    activeUsers: number;
    newUsersLast7Days: number;
    totalRoles: number;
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

    getAnalytics(): Observable<UserAnalytics> {
        return this.http.get<UserAnalytics>(`${environment.apiUrl}/api/v1/user/analytics`);
    }

    getProvisionCandidates(): Observable<Employee[]> {
        return this.http.get<Employee[]>(`${this.apiUrl}/provision-candidates`);
    }

    getStudentProvisionCandidates(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/provision-candidates/students`);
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
