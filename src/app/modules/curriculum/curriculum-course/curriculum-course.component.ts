import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatOption } from "@angular/material/select";
import { MatSelectModule } from "@angular/material/select";
import { DataGridComponent } from "../../../shared/ui/data-grid/data-grid.component";
import { BreadcrumbComponent } from "../../../core/layout/breadcrumb/breadcrumb.component";
import { WindowModalComponent } from "../../../utilities/components/window-modal/window-modal.component";
import { FiltableSelectInputComponent } from "../../../utilities/components/filtable-select-input/filtable-select-input.component";
import { CurriculumCourseService } from "../services/curriculum-course/curriculum-course.service";
import { TableActionInterface, TableDataItemInterface } from "../../../utilities";
import { TableColumnHeader } from "../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import {
  ConfirmationDialogComponent
} from "../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { CurriculumProgramComponent } from "../curriculum-program/curriculum-program.component";
import { CurriculumOutcomeInterface, CurriculumProgramInterface } from "../interfaces";
import { EmployeeInterface } from "../../human-resource/hr/interfaces";
import { EmployeeService } from "../../human-resource/services/employee/employee.service";
import { CurriculumProgramService } from "../services/curriculum-program/curriculum-program.service";
import { CurriculumOutcomeService } from "../services/curriculum-outcome/curriculum-outcome.service";
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-curriculum-course',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOption,
    DataGridComponent,
    BreadcrumbComponent,
    WindowModalComponent,
    FiltableSelectInputComponent,
  ],
  templateUrl: './curriculum-course.component.html',
  styleUrl: './curriculum-course.component.scss'
})
export class CurriculumCourseComponent extends PaginationSearchAndSort implements OnInit {
  private readonly courseService = inject(CurriculumCourseService);
  private readonly programService = inject(CurriculumProgramService);
  private readonly outcomeService = inject(CurriculumOutcomeService);
  private readonly employeeService = inject(EmployeeService);

  private readonly destroyRef = inject(DestroyRef);

  curriculumPrograms: CurriculumProgramInterface[] = [];
  curriculumOutcomes: CurriculumOutcomeInterface[] = [];
  instructors: EmployeeInterface[] = [];


  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Title', value: 'title' },
    { header: 'Syllabus', value: 'syllabus' },
    { header: 'Curriculum Program', value: 'curriculumProgram.name' },
    { header: 'Curriculum Outcome', value: 'curriculumOutcome.title' },
    { header: 'Curriculum Instructor', value: 'instructor.firstname' },
    { header: 'Description', value: 'description' },
    { header: 'Status', value: 'active' },
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Manage Structure",
      icon: "account_tree",
      color: "primary",
      function: (data: TableDataItemInterface) => {
        this.router.navigate(['/curriculum/courses/detail', data['id']]);
      },
    },
    {
      label: "Edit",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
      },
    },
    {
      label: "Active",
      icon: "edit_note",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateCourse(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['title']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Course",
    icon: "add_circle",
    modalId: "CREATECOURSE",
    function: () => {
      this.openModal();
    }
  }];

  courseForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog,
    private router: Router
  ) {
    super();
    this.courseForm = this.formBuilder.group({
      code: ['', [Validators.required]],
      title: ['', [Validators.required]],
      syllabus: ['', [Validators.required]],
      curriculumProgram: ['', [Validators.required]],
      curriculumOutcome: ['', [Validators.required]],
      instructor: [null],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadPrograms();
    this.loadOutcomes();
    this.loadInstructors();
  }

  override loadData() {
    this.courseService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((courses) => {
          if (courses && courses.content) {
            this.totalElements = courses.totalElements;
            this.pageSize = courses.size;
            this.pageIndex = courses.number;
            return courses.content.map((course) => ({
              id: course.id,
              title: course.title,
              code: course.code,
              syllabus: course.syllabus,
              instructor: course.instructor,
              curriculumOutcome: course.curriculumOutcome,
              curriculumProgram: course.curriculumProgram,
              description: course.description,
              active: course.active
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.tableData = data;
      });
  }

  loadPrograms() {
    this.programService.findAll().subscribe(programs => {
      this.curriculumPrograms = (programs || []).filter(program => program.active);
    });
  }

  loadOutcomes() {
    this.outcomeService.findAll().subscribe(outcomes => {
      this.curriculumOutcomes = (outcomes || []).filter(outcome => outcome.active);
    });
  }

  loadInstructors() {
    this.employeeService.findAll().subscribe(employees => {
      this.instructors = (employees || []).filter(employee => employee.active);
    });
  }

  saveCourse() {
    if (!this.courseForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum course data"));
      return;
    }

    const payload = this.courseForm.value;

    if (this.modalMode === 'edit' && this.currentCourseId) {
      payload.id = this.currentCourseId;
      this.courseService.update(this.currentCourseId, payload).subscribe({
        next: (course) => this.handleSuccess(course, "updated"),
        error: (err) => this.handleError(err)
      });
    } else {
      this.courseService.create(payload).subscribe({
        next: (course) => this.handleSuccess(course, "created"),
        error: (err) => this.handleError(err)
      });
    }
  }

  handleSuccess(course: any, action: string) {
    if (course) {
      this.toastr.success(this.translateService.instant(`Course successfully ${action}`), undefined, {
        progressBar: true,
        positionClass: 'toast-top-right',
      });
      this.courseForm.reset();
      this.closeModal();
    }
    this.loadData();
  }

  handleError(error: HttpErrorResponse) {
    let errorMessage = this.translateService.instant(error.message);
    if (error.error && error.error.message) {
      errorMessage += `. ${error.error.message}`;
    }
    this.toastr.error(errorMessage, undefined, {
      progressBar: true,
      positionClass: 'toast-bottom-right',
    });
  }

  openDeleteConfirmationDialog(id: number, title: string): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: this.translateService.instant("Are you sure?"),
        message: this.translateService.instant(`Delete ${title}`),
        confirmButtonText: this.translateService.instant("Delete"),
        cancelButtonText: this.translateService.instant("Cancel")
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.deleteCourse(id);
      }
    })
  }

  deleteCourse(id: number) {
    this.courseService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Course successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateCourse(id: number, status: boolean) {
    this.courseService.activateOrDeactivate(id, status)
      .subscribe({
        next: (course) => {
          if (course) {
            this.toastr.success(this.translateService.instant("Course successfully activated " + (course.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("course.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating course: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating course`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  currentCourseId: number | null = null;

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.courseForm.reset();
    this.currentCourseId = data ? data['id'] : null;

    if (data) {
      this.modalMode = 'edit';
      this.courseForm.patchValue({
        ...data,
        curriculumProgram: (data['curriculumProgram'] as any)?.id ?? data['curriculumProgram'],
        curriculumOutcome: (data['curriculumOutcome'] as any)?.id ?? data['curriculumOutcome'],
        instructor: (data['instructor'] as any)?.id ?? data['instructorId']
      });
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }

  closeWindow() {
    this.router.navigate(['/curriculum']);
  }
}
