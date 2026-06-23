import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CurriculumProgramService } from "../services/curriculum-program/curriculum-program.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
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
  templateUrl: './curriculum-program.component.html',
  styleUrl: './curriculum-program.component.scss',
  standalone: false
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
    { header: 'Sub Department', value: 'name' },
    { header: 'Curriculum Outcome', value: 'title' },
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
        this.openDeleteConfirmationDialog(data['id'], data['grade']);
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
    this.outcomeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort,
    )
      .pipe(
        map((outcomes) => {
          if (outcomes && outcomes.content) {
            this.totalElements = outcomes.totalElements;
            this.pageSize = outcomes.size;
            this.pageIndex = outcomes.number;
            return outcomes.content
              .filter((outcome) => outcome.active)
              .map((outcome) => ({
                id: outcome.id,
                title: outcome.title,
                level: outcome.level,
                description: outcome.description,
                assessmentMethod: outcome.assessmentMethod,
                category: outcome.category,
                active: outcome.active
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
        this.outcomes = data;
      });
  }

  loadSubDepartments() {
    this.subDepartmentService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((subDepartments) => {
          if (subDepartments && subDepartments.content) {
            this.totalElements = subDepartments.totalElements;
            this.pageSize = subDepartments.size;
            this.pageIndex = subDepartments.number;
            return subDepartments.content
              .filter(subDepartment => subDepartment.active)
              .map((subDepartment) => ({
                id: subDepartment.id,
                name: subDepartment.name,
                code: subDepartment.code,
                description: subDepartment.description,
                department: subDepartment.department,
                active: subDepartment.active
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
        this.subDepartments = data;
      });
  }

  createProgram() {
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum program data"));
      return;
    }
    this.programService.create(this.programForm.value)
      .subscribe({
        next: (program) => {
          if (program) {
            this.toastr.success(this.translateService.instant("Program successfully created"), undefined, {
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

    if (data) {
      this.modalMode = 'edit';
      this.programForm.patchValue(data);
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
