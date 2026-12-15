import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { CurriculumProgramService } from "../services/curriculum-program/curriculum-program.service";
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
import { TableActionInterface, TableDataItemInterface } from "../../../utilities";
import { TableColumnHeader } from "../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from '@angular/router'; // Added Router import
import {
  ConfirmationDialogComponent
} from "../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { CurriculumOutcomeInterface } from "../interfaces";
import { CurriculumOutcomeService } from "../services/curriculum-outcome/curriculum-outcome.service";
import { SubDepartmentService } from "../../human-resource/services/sub-department/sub-department.service";
import { SubDepartmentInterface } from "../../human-resource/hr/interfaces";
import { StudyMode } from "../../../utilities/enums/Enums";
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-curriculum-program',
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
  templateUrl: './curriculum-program.component.html',
  styleUrl: './curriculum-program.component.scss'
})
export class CurriculumProgramComponent extends PaginationSearchAndSort implements OnInit {
  private readonly programService = inject(CurriculumProgramService);
  private readonly outcomeService = inject(CurriculumOutcomeService);
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly destroyRef = inject(DestroyRef);

  outcomes: CurriculumOutcomeInterface[] = [];
  subDepartments: SubDepartmentInterface[] = [];
  studyMode: any[] = [];


  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Duration', value: 'duration' },
    { header: 'Study Mode', value: 'studyMode' },
    { header: 'Sub Department', value: 'subDepartment.name' },
    { header: 'Curriculum Outcome', value: 'curriculumOutcome.title' },
    { header: 'Description', value: 'description' },
    { header: 'Status', value: 'active' },
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Manage Structure",
      icon: "account_tree",
      color: "primary",
      function: (data: TableDataItemInterface) => {
        this.router.navigate(['/curriculum/programs/detail', data['id']]);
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
        this.deactivateProgram(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['name']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Program",
    icon: "add_circle",
    modalId: "CREATEPROGRAM",
    function: () => {
      this.openModal();
    }
  }];

  programForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog,
    private router: Router // Injected Router
  ) {
    super();
    this.programForm = this.formBuilder.group({
      code: ['', [Validators.required]],
      name: ['', [Validators.required]],
      duration: ['', [Validators.required]],
      studyMode: ['', [Validators.required]],
      curriculumOutcome: ['', [Validators.required]],
      subDepartment: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadCategories();
    this.loadSubDepartments();
    this.studyMode.push(StudyMode[0])
    this.studyMode.push(StudyMode[1])
    this.studyMode.push(StudyMode[2])
  }

  override loadData() {
    this.programService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort,
    )
      .pipe(
        map((programs) => {
          if (programs && programs.content) {
            this.totalElements = programs.totalElements;
            this.pageSize = programs.size;
            this.pageIndex = programs.number;
            return programs.content.map((program) => ({
              id: program.id,
              code: program.code,
              name: program.name,
              duration: program.duration,
              studyMode: program.studyMode,
              curriculumOutcome: program.curriculumOutcome,
              description: program.description,
              subDepartment: program.subDepartment,
              active: program.active
            }));
          } else {
            this.totalElements = 0;
            this.pageSize = 10;
            this.pageIndex = 0;
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.tableData = data;
      });
  }

  loadCategories() {
    this.outcomeService.findAll().subscribe(outcomes => {
      this.outcomes = (outcomes || []).filter(outcome => outcome.active);
    });
  }

  loadSubDepartments() {
    this.subDepartmentService.findAll().subscribe(subDepartments => {
      this.subDepartments = (subDepartments || []).filter(subDepartment => subDepartment.active);
    });
  }

  createProgram() {
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum program data"));
      return;
    }
    const formValue = this.programForm.value;
    const request = this.modalMode === 'edit' && this.currentProgramId
      ? this.programService.update(this.currentProgramId, formValue)
      : this.programService.create(formValue);

    request
      .subscribe({
        next: (program) => {
          if (program) {
            this.toastr.success(this.translateService.instant(
              this.modalMode === 'edit' ? "Program successfully updated" : "Program successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.programForm.reset();
            this.closeModal();
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant(error.message);
          if (error.error && error.error.message) {
            errorMessage += `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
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
        this.deleteProgram(id);
      }
    })
  }

  deleteProgram(id: number) {
    this.programService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Program successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateProgram(id: number, status: boolean) {
    this.programService.activateOrDeactivate(id, status)
      .subscribe({
        next: (program) => {
          if (program) {
            this.toastr.success(this.translateService.instant("Program successfully activated " + (program.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("program.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating program: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating program`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.programForm.reset();
    this.currentProgramId = data ? data['id'] : null;

    if (data) {
      this.modalMode = 'edit';
      this.programForm.patchValue({
        ...data,
        curriculumOutcome: (data['curriculumOutcome'] as any)?.id ?? data['curriculumOutcome'],
        subDepartment: (data['subDepartment'] as any)?.id ?? data['subDepartment']
      });
    } else {
      this.modalMode = 'create';
    }
  }

  currentProgramId: number | null = null;

  closeModal() {
    this.modalOpen = false;
  }

  closeWindow() {
    this.router.navigate(['/curriculum']);
  }
}
