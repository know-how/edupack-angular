import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseCrudService, CrudActions } from '../../../utilities/services/base-crud.service';
import { environment } from '../../../../environments/environment.development';
import {
    Vehicle,
    VehicleRequest,
    VehicleDailyLog,
    VehicleRequestDecision,
    MaintenanceScheduleItem,
    FleetDashboardStats
} from '../interfaces/fleet.interfaces';

@Injectable({
    providedIn: 'root'
})
export class FleetVehicleService extends BaseCrudService<Vehicle, Vehicle, Vehicle> {
    protected override endpoint = '/api/fleet/vehicles';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        update: '',
        delete: ''
    };

    /** Maintenance scheduler: license/insurance expiring within N days. */
    getMaintenanceSchedule(days = 30): Observable<MaintenanceScheduleItem[]> {
        return this.http.get<MaintenanceScheduleItem[]>(
            `${environment.apiUrl}${this.endpoint}/maintenance-schedule?days=${days}`);
    }
}

@Injectable({
    providedIn: 'root'
})
export class FleetRequestService extends BaseCrudService<VehicleRequest, VehicleRequest, VehicleRequest> {
    protected override endpoint = '/api/fleet/requests';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        update: '',
        delete: ''
    };

    /** REQUESTED -> APPROVED */
    approve(id: number, comment?: string): Observable<VehicleRequest> {
        return this.http.post<VehicleRequest>(
            `${environment.apiUrl}${this.endpoint}/${id}/approve`, { comment });
    }

    /** REQUESTED -> REJECTED */
    reject(id: number, comment?: string): Observable<VehicleRequest> {
        return this.http.post<VehicleRequest>(
            `${environment.apiUrl}${this.endpoint}/${id}/reject`, { comment });
    }

    /** APPROVED -> ASSIGNED (picks an available vehicle + driver) */
    assign(id: number, decision: VehicleRequestDecision): Observable<VehicleRequest> {
        return this.http.post<VehicleRequest>(
            `${environment.apiUrl}${this.endpoint}/${id}/assign`, decision);
    }

    /** ASSIGNED -> COMPLETED (releases the vehicle back to AVAILABLE) */
    complete(id: number): Observable<VehicleRequest> {
        return this.http.post<VehicleRequest>(
            `${environment.apiUrl}${this.endpoint}/${id}/complete`, {});
    }

    /** REQUESTED / APPROVED -> CANCELLED */
    cancel(id: number): Observable<VehicleRequest> {
        return this.http.post<VehicleRequest>(
            `${environment.apiUrl}${this.endpoint}/${id}/cancel`, {});
    }
}

@Injectable({
    providedIn: 'root'
})
export class FleetLogService extends BaseCrudService<VehicleDailyLog, VehicleDailyLog, VehicleDailyLog> {
    protected override endpoint = '/api/fleet/daily-logs';

    protected override actions: CrudActions = {
        ...this.actions,
        findAll: 'all',
        create: '',
        findById: '',
        update: '',
        delete: ''
    };
}

@Injectable({
    providedIn: 'root'
})
export class FleetDashboardService {
    private readonly http = inject(HttpClient);
    private readonly endpoint = '/api/fleet/dashboard';

    getStats(): Observable<FleetDashboardStats> {
        return this.http.get<FleetDashboardStats>(`${environment.apiUrl}${this.endpoint}/stats`);
    }
}
