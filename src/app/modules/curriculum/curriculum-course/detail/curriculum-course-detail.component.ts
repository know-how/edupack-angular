import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { CurriculumCourseService } from '../../services/curriculum-course/curriculum-course.service';
import { CurriculumCourseResourceService } from '../../services/curriculum-course/curriculum-course-resource.service';
import { CurriculumCourseInterface, CurriculumCourseResourcesInterface } from '../../interfaces';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { TableColumnHeader, TableActionInterface, CreateButtonInterface, TableDataItemInterface } from '../../../../utilities';
import { WindowModalComponent } from '../../../../utilities/components/window-modal/window-modal.component';

@Component({
    selector: 'app-curriculum-course-detail',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatButtonModule,
        MatIconModule,
        MatTabsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        BreadcrumbComponent,
        SearchableTableComponent,
        WindowModalComponent
    ],
    templateUrl: './curriculum-course-detail.component.html',
    styleUrls: ['./curriculum-course-detail.component.scss']
})
export class CurriculumCourseDetailComponent implements OnInit {

    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private courseService = inject(CurriculumCourseService);
    private resourceService = inject(CurriculumCourseResourceService);

    courseId: number | null = null;
    course: CurriculumCourseInterface | null = null;

    resourceTableData: any[] = [];
    resourceTableColumnHeaders: TableColumnHeader[] = [
        { header: 'Resource Name', value: 'name' },
        { header: 'Type', value: 'type' },
        { header: 'URL/Link', value: 'url' },
        { header: 'Status', value: 'active' },
    ];

    resourceTableActions: TableActionInterface[] = [
        {
            label: "Edit",
            icon: "edit_note",
            color: "accent",
            function: (data: TableDataItemInterface) => {
                this.openResourceModal(data);
            },
        },
        {
            label: "Delete",
            icon: "delete",
            color: "warn",
            function: (data: TableDataItemInterface) => {
                this.deleteResource(data['id'] as number);
            },
        },
    ];

    resourceCreateButton: CreateButtonInterface[] = [{
        label: "Add Resource",
        icon: "add_circle",
        modalId: "CREATERESOURCE",
        function: () => {
            this.openResourceModal();
        }
    }];

    resourceForm!: FormGroup;
    modalOpen = false;
    modalMode: 'create' | 'edit' = 'create';
    currentResourceId: number | null = null;

    private readonly fb = inject(FormBuilder);

    constructor() {
        this.resourceForm = this.fb.group({
            name: ['', [Validators.required]],
            type: ['', [Validators.required]],
            url: ['', [Validators.required]],
            active: [true]
        });
    }

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.courseId = +id;
                this.loadCourse(this.courseId);
                this.loadResources(this.courseId);
            }
        });
    }

    loadCourse(id: number) {
        this.courseService.findById(id).subscribe(data => this.course = data);
    }

    loadResources(id: number) {
        this.resourceService.findAll().subscribe(resources => {
            if (resources) {
                // Filter by course if linked. Assuming resource has courseId.
                // If not, this is a placeholder. Standarded backend usually links them.
                this.resourceTableData = resources.filter((r: any) => r.courseId === id || !r.courseId);
            }
        });
    }

    openResourceModal(data?: any) {
        this.modalOpen = true;
        this.resourceForm.reset({ active: true });
        this.currentResourceId = data ? data.id : null;
        if (data) {
            this.modalMode = 'edit';
            this.resourceForm.patchValue(data);
        } else {
            this.modalMode = 'create';
        }
    }

    closeModal() {
        this.modalOpen = false;
    }

    saveResource() {
        if (this.resourceForm.invalid) return;
        const payload = { ...this.resourceForm.value, courseId: this.courseId };

        if (this.modalMode === 'edit' && this.currentResourceId) {
            this.resourceService.update(this.currentResourceId, payload).subscribe(() => this.handleSuccess());
        } else {
            this.resourceService.create(payload).subscribe(() => this.handleSuccess());
        }
    }

    handleSuccess() {
        this.closeModal();
        if (this.courseId) this.loadResources(this.courseId);
    }

    deleteResource(id: number) {
        this.resourceService.softDelete(id).subscribe(() => {
            if (this.courseId) this.loadResources(this.courseId);
        });
    }

    goBack() {
        this.router.navigate(['/curriculum/courses']);
    }
}
