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
import { TableActionInterface, TableDataItemInterface } from "../../../utilities";
import { TableColumnHeader } from "../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { CurriculumCourseSectionService } from "../services/curriculum-section/curriculum-course-section.service";
import { CurriculumOutcomeInterface, CurriculumProgramInterface } from "../interfaces";
import { CurriculumProgramService } from "../services/curriculum-program/curriculum-program.service";
import { CurriculumOutcomeService } from "../services/curriculum-outcome/curriculum-outcome.service";
import { EmployeeService } from "../../human-resource/services/employee/employee.service";
import { EmployeeInterface } from "../../human-resource/hr/interfaces";
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-curriculum-section',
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
  templateUrl: './curriculum-section.component.html',
  styleUrl: './curriculum-section.component.scss'
})
export class CurriculumSectionComponent extends PaginationSearchAndSort implements OnInit {
  private readonly sectionService = inject(CurriculumCourseSectionService);
  private readonly programService = inject(CurriculumProgramService);
  private readonly outcomeService = inject(CurriculumOutcomeService);
  private readonly employeeService = inject(EmployeeService);

  private readonly destroyRef = inject(DestroyRef);

  programs: CurriculumProgramInterface[] = [];
  outcomes: CurriculumOutcomeInterface[] = [];
  employees: EmployeeInterface[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Title', value: 'title' },
    { header: 'Program', value: 'curriculumProgram.name' },
    { header: 'Outcome', value: 'curriculumOutcome.title' },
    { header: 'Status', value: 'active' },
  ];

  tableActions: TableActionInterface[] = [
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
        this.deactivateSection(data['id'], data['active']);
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
    label: "Add Section",
    icon: "add_circle",
    modalId: "CREATECATEGORY",
    function: () => {
      this.openModal();
    }
  }];

  sectionForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.sectionForm = this.formBuilder.group({
      title: ['', [Validators.required]],
      code: ['', [Validators.required]],
      curriculumOutcome: ['', [Validators.required]],
      curriculumProgram: ['', [Validators.required]],
      employee: [[]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadOutcomes();
    this.loadPrograms();
    this.loadEmployees();
  }

  override loadData() {
    this.sectionService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((sections) => {
          if (sections && sections.content) {
            this.totalElements = sections.totalElements;
            this.pageSize = sections.size;
            this.pageIndex = sections.number;
            return sections.content.map((section) => ({
              id: section.id,
              title: section.title,
              code: section.code,
              curriculumProgram: section.curriculumProgram,
              curriculumOutcome: section.curriculumOutcome,
              employee: section.employee,
              active: section.active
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
        console.log(data)
        this.tableData = data;
      });
  }

  loadPrograms() {
    this.programService.findAll().subscribe(programs => {
      this.programs = (programs || []).filter(program => program.active);
    });
  }

  loadOutcomes() {
    this.outcomeService.findAll().subscribe(outcomes => {
      this.outcomes = (outcomes || []).filter(outcome => outcome.active);
    });
  }

  loadEmployees() {
    this.employeeService.findAll().subscribe(employees => {
      this.employees = (employees || []).filter(employee => employee.active);
    });
  }

  createSection() {
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum section data"));
      return;
    }
    const request = this.modalMode === 'edit' && this.currentSectionId
      ? this.sectionService.update(this.currentSectionId, this.sectionForm.value)
      : this.sectionService.create(this.sectionForm.value);

    request
      .subscribe({
        next: (section) => {
          if (section) {
            this.toastr.success(this.translateService.instant(
              this.modalMode === 'edit' ? "Section successfully updated" : "Section successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.sectionForm.reset();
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
        this.deleteSection(id);
      }
    })
  }

  deleteSection(id: number) {
    this.sectionService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Section successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateSection(id: number, status: boolean) {
    this.sectionService.activateOrDeactivate(id, status)
      .subscribe({
        next: (section) => {
          if (section) {
            this.toastr.success(this.translateService.instant("Section successfully activated " + (section.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("section.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating section: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating section`;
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
    this.sectionForm.reset();
    this.currentSectionId = data ? data['id'] : null;

    if (data) {
      this.modalMode = 'edit';
      this.sectionForm.patchValue({
        ...data,
        curriculumProgram: (data['curriculumProgram'] as any)?.id ?? data['curriculumProgram'],
        curriculumOutcome: (data['curriculumOutcome'] as any)?.id ?? data['curriculumOutcome'],
        employee: ((data['employee'] as any[]) ?? []).map(employee => employee.id)
      });
    } else {
      this.modalMode = 'create';
    }
  }

  currentSectionId: number | null = null;

  closeModal() {
    this.modalOpen = false;
  }
}
