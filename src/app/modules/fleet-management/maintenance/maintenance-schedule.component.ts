import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { FleetVehicleService } from '../services/fleet.service';
import { MaintenanceScheduleItem } from '../interfaces/fleet.interfaces';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableFilterField } from '../../../utilities/interfaces/TableFilterField';
import { WorkflowRegistryService } from '../../../core/workflows/workflow-registry.service';

@Component({
    selector: 'app-maintenance-schedule',
    standalone: true,
    imports: [
        CommonModule,
        DataGridComponent,
        BreadcrumbComponent
    ],
    templateUrl: './maintenance-schedule.component.html',
    styleUrl: './maintenance-schedule.component.scss'
})
export class MaintenanceScheduleComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly workflows = inject(WorkflowRegistryService);

    items: MaintenanceScheduleItem[] = [];
    isLoading = false;

    readonly scheduleWindowDays = 30;

    createButtonConfig: CreateButtonInterface[] = [];

    tableColumns: TableColumnHeader[] = [
        { value: 'registrationNumber', header: 'Registration' },
        { value: 'vehicleLabel', header: 'Vehicle' },
        { value: 'documentType', header: 'Document', dataType: 'status' },
        { value: 'expiryDate', header: 'Expiry Date' },
        { value: 'daysRemaining', header: 'Days Left' },
        { value: 'status', header: 'Vehicle Status', dataType: 'status' }
    ];

    filterFields: TableFilterField[] = [
        { name: 'registrationNumber', label: 'Registration', type: 'text', colSpan: 'col-md-4' },
        { name: 'documentType', label: 'Document', type: 'select', options: [
            { label: 'License', value: 'LICENSE' },
            { label: 'Insurance', value: 'INSURANCE' }
        ], colSpan: 'col-md-3' }
    ];

    get urgentCount(): number {
        return this.items.filter(i => i.daysRemaining <= 7).length;
    }

    constructor(private vehicleService: FleetVehicleService) { }

    ngOnInit(): void {
        this.registerWorkflows();
        this.loadSchedule();
    }

    private registerWorkflows(): void {
        this.workflows.addActions('fleet', [
            {
                id: 'fleet-maintenance-view',
                label: 'Maintenance Schedule',
                icon: 'build',
                description: 'Vehicles with expiring license or insurance',
                run: () => this.loadSchedule(),
            },
        ]);
    }

    loadSchedule(): void {
        this.isLoading = true;
        this.vehicleService.getMaintenanceSchedule(this.scheduleWindowDays).subscribe({
            next: (items) => {
                this.items = items.map(i => ({ ...i, vehicleLabel: `${i.make} ${i.model}` }));
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load maintenance schedule', err);
                this.isLoading = false;
                this.cdr.markForCheck();
            }
        });
    }
}
