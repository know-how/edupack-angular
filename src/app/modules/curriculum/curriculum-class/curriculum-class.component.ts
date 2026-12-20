import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { DataGridComponent } from '../../../shared/ui/data-grid/data-grid.component';
import { BreadcrumbComponent } from '../../../core/layout/breadcrumb/breadcrumb.component';
import { WindowModalComponent } from '../../../utilities/components/window-modal/window-modal.component';
import { CurriculumClassService } from '../services/curriculum-class.service';
import { CurriculumCourseService } from '../services/curriculum-course/curriculum-course.service';
import { PaginationSearchAndSort } from '../../../utilities/PaginationSearchAndSort';
import { CreateButtonInterface } from '../../../utilities/interfaces/CreateButtonInterface';
import { TableActionInterface } from '../../../utilities/interfaces/TableActionInterface';
import { TableColumnHeader } from '../../../utilities/interfaces/TableColumnHeader';
import { TableDataItemInterface } from '../../../utilities/interfaces/TableDataItemInterface';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-curriculum-class',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatIconModule,
        DataGridComponent,
        BreadcrumbComponent,
        WindowModalComponent
    ],
    templateUrl: './curriculum-class.component.html',
    styleUrl: './curriculum-class.component.scss'
})
export class CurriculumClassComponent extends PaginationSearchAndSort implements OnInit {
    private service = inject(CurriculumClassService);
    private courseService = inject(CurriculumCourseService);
    private fb = inject(FormBuilder);
    private toastr = inject(ToastrService);

    courses: any[] = [];
    classForm!: FormGroup;
    currentClassId: number | null = null;

    tableColumnHeaders: TableColumnHeader[] = [
        { header: 'Name', value: 'name' },
        { header: 'Course', value: 'course.title' },
        { header: 'Academic Year', value: 'academicYearId' },
        { header: 'Instructor', value: 'instructor.name' },
        { header: 'Capacity', value: 'capacity' }
    ];

    tableActions: TableActionInterface[] = [
        {
            label: 'Edit',
            icon: 'edit',
            color: 'accent',
            function: (data: TableDataItemInterface) => this.openModal(data)
        },
        {
            label: 'Delete',
            icon: 'delete',
            color: 'warn',
            function: (data: TableDataItemInterface) => {
                if (confirm('Are you sure you want to delete this class?')) {
                    this.deleteClass(data['id']);
                }
            }
        }
    ];

    createButton: CreateButtonInterface[] = [{
        label: 'Add Class',
        icon: 'add_circle',
        modalId: 'CREATE_CLASS',
        function: () => this.openModal()
    }];

    constructor() {
        super();
        this.classForm = this.fb.group({
            name: ['', Validators.required],
            courseId: [null, Validators.required],
            academicYearId: [null],
            semesterId: [null],
            instructorId: [null],
            capacity: [0, Validators.min(0)]
        });
    }

    ngOnInit(): void {
        this.loadData();
        this.courseService.findAll().subscribe(courses => this.courses = courses);
    }

    override loadData() {
        this.service.getPage(this.pageIndex, this.pageSize, this.searchQuery, this.currentSort).subscribe({
            next: (response: any) => {
                this.tableData = response?.content ?? [];
                this.totalElements = response?.totalElements ?? 0;
            },
            error: (err) => console.error('Failed to load classes', err)
        });
    }

    openModal(data?: TableDataItemInterface) {
        this.modalOpen = true;
        this.classForm.reset({ capacity: 0 });
        this.currentClassId = data ? data['id'] : null;

        if (data) {
            this.modalMode = 'edit';
            this.classForm.patchValue({
                name: data['name'],
                courseId: (data['course'] as any)?.id ?? data['courseId'],
                academicYearId: data['academicYearId'],
                semesterId: data['semesterId'],
                instructorId: data['instructorId'],
                capacity: data['capacity']
            });
        } else {
            this.modalMode = 'create';
        }
    }

    closeModal() {
        this.modalOpen = false;
    }

    saveClass() {
        if (this.classForm.invalid) return;

        const request = this.modalMode === 'edit' && this.currentClassId
            ? this.service.update(this.currentClassId, this.classForm.value)
            : this.service.create(this.classForm.value);

        request.subscribe({
            next: () => {
                this.toastr.success(`Class successfully ${this.modalMode === 'edit' ? 'updated' : 'created'}`);
                this.closeModal();
                this.loadData();
            },
            error: (err) => this.toastr.error(err?.message || 'Failed to save class')
        });
    }

    deleteClass(id: number) {
        this.service.softDelete(id).subscribe(() => this.loadData());
    }
}
