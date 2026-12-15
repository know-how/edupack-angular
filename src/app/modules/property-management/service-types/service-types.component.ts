import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { NotificationService } from '../../../core/services/notification.service';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import {
    PropertyManagementService,
    PropertyServiceType
} from '../services/property-management.service';

@Component({
    selector: 'app-service-types',
    standalone: true,
    imports: [CommonModule, FormsModule, DataGridComponent, BreadcrumbComponent],
    templateUrl: './service-types.component.html',
    styleUrl: './service-types.component.scss'
})
export class ServiceTypesComponent implements OnInit {
    private readonly cdr = inject(ChangeDetectorRef);
    private readonly notifications = inject(NotificationService);

    serviceTypes: PropertyServiceType[] = [];
    newName = '';
    isLoading = false;
    isSaving = false;

    tableColumns: TableColumnHeader[] = [
        { value: 'name', header: 'Service Type' }
    ];

    constructor(private readonly propertyService: PropertyManagementService) { }

    ngOnInit(): void {
        this.loadServiceTypes();
    }

    loadServiceTypes(): void {
        this.isLoading = true;
        this.propertyService.listServiceTypes().subscribe({
            next: (serviceTypes) => {
                this.serviceTypes = serviceTypes ?? [];
                this.isLoading = false;
                this.cdr.markForCheck();
            },
            error: (err: unknown) => {
                console.error('Failed to load service types', err);
                this.isLoading = false;
                this.notifications.showError('Could not load service types');
                this.cdr.markForCheck();
            }
        });
    }

    addServiceType(): void {
        const name = this.newName.trim();
        if (!name || this.isSaving) {
            return;
        }
        this.isSaving = true;
        this.propertyService.addServiceType(name).subscribe({
            next: () => {
                this.isSaving = false;
                this.newName = '';
                this.notifications.showSuccess('Service type added');
                this.loadServiceTypes();
            },
            error: (err: unknown) => {
                this.isSaving = false;
                this.notifications.showError(this.errorMessage(err, 'Could not add service type'));
                this.cdr.markForCheck();
            }
        });
    }

    private errorMessage(err: unknown, fallback: string): string {
        if (err && typeof err === 'object') {
            const candidate = err as { error?: { message?: string }; message?: string };
            if (candidate.error && typeof candidate.error.message === 'string' && candidate.error.message) {
                return candidate.error.message;
            }
            if (typeof candidate.message === 'string' && candidate.message) {
                return candidate.message;
            }
        }
        return fallback;
    }
}
