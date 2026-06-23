import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { SearchableTableComponent } from '../../../utilities/components/searchable-table/searchable-table.component';
import { CurriculumClassService } from '../services/curriculum-class.service';
import { TableColumnHeader, CreateButtonInterface } from '../../../utilities';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
    selector: 'app-curriculum-class',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        SearchableTableComponent
    ],
    template: `
    <div class="row">
        <div class="col-12">
            <mat-card>
                <mat-card-header>
                    <mat-card-title>Class Management</mat-card-title>
                </mat-card-header>
                <mat-card-content>
                    <app-searchable-table
                        [columnHeaders]="columns"
                        [data]="data"
                        [createButton]="createButtons">
                    </app-searchable-table>
                </mat-card-content>
            </mat-card>
        </div>
    </div>
  `
})
export class CurriculumClassComponent implements OnInit {
    private service = inject(CurriculumClassService);
    private notification = inject(NotificationService);

    data: any[] = [];

    columns: TableColumnHeader[] = [
        { header: 'Name', value: 'name' },
        { header: 'Course', value: 'course.title' },
        { header: 'Academic Year', value: 'academicYearId' },
        { header: 'Capacity', value: 'capacity' }
    ];

    createButtons: CreateButtonInterface[] = [
        {
            label: 'Add Class',
            icon: 'add',
            function: () => this.openCreateModal()
        }
    ];

    ngOnInit() {
        this.loadClasses();
    }

    loadClasses() {
        this.service.findAll().subscribe((res: any) => {
            this.data = res;
        });
    }

    openCreateModal() {
        this.notification.showInfo("Create Class Modal - To Be Implemented");
    }
}
