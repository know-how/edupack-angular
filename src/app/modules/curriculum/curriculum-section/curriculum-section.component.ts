import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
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
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-curriculum-section',
  templateUrl: './curriculum-section.component.html',
  styleUrl: './curriculum-section.component.scss',
  standalone: false
})
export class CurriculumSectionComponent extends PaginationSearchAndSort implements OnInit {
  private readonly sectionService = inject(CurriculumCourseSectionService);
  private readonly programService = inject(CurriculumProgramService);
  private readonly outcomeService = inject(CurriculumOutcomeService);

  private readonly destroyRef = inject(DestroyRef);

  programs: CurriculumProgramInterface[] = [];
  outcomes: CurriculumOutcomeInterface[] = [];

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Title', value: 'title' },
    { header: 'Program', value: 'code' },
    { header: 'Outcome', value: 'title' },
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
        this.openDeleteConfirmationDialog(data['id'], data['grade']);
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
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadOutcomes();
    this.loadPrograms();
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
              employees: section.employees,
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
    this.programService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((programs) => {
          if (programs && programs.content) {
            this.totalElements = programs.totalElements;
            this.pageSize = programs.size;
            this.pageIndex = programs.number;

            return programs.content
              .filter(program => program.active)
              .map((program) => ({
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
        this.programs = data;
      });
  }

  loadOutcomes() {
    this.outcomeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((outcomes) => {
          if (outcomes && outcomes.content) {
            this.totalElements = outcomes.totalElements;
            this.pageSize = outcomes.size;
            this.pageIndex = outcomes.number;
            return outcomes.content
              .filter(outcome => outcome.active)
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

  createSection() {
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum section data"));
      return;
    }
    this.sectionService.create(this.sectionForm.value)
      .subscribe({
        next: (section) => {
          if (section) {
            this.toastr.success(this.translateService.instant("Section successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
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

    if (data) {
      this.modalMode = 'edit';
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal() {
    this.modalOpen = false;
  }
}
