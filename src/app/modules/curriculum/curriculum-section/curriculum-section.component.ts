import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../shared";
import {TableColumnHeader} from "../../../shared/interfaces/TableColumnHeader";
import {CreateButtonInterface} from "../../../shared/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../shared/components/confirmation-dialog/confirmation-dialog.component";
import {CourseSectionService} from "../services/curriculum-section/course-section.service";
import {CurriculumOutcomeInterface, CurriculumProgramInterface} from "../interfaces";
import {ProgramService} from "../services/curriculum-program/program.service";
import {OutcomeService} from "../services/curriculum-outcome/outcome.service";

@Component({
  selector: 'app-curriculum-section',
  templateUrl: './curriculum-section.component.html',
  styleUrl: './curriculum-section.component.scss'
})
export class CurriculumSectionComponent implements OnInit{
  private readonly sectionService = inject(CourseSectionService);
  private readonly programService = inject(ProgramService);
  private readonly outcomeService = inject(OutcomeService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  programs: CurriculumProgramInterface[] = [];
  outcomes: CurriculumOutcomeInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';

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
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.openModal(data);
      },
    },
    {
      label: "Active",
      icon: "ti-pencil-alt",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.deactivateSection(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "ti-trash",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['grade']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Section",
    icon: "ti-plus",
    modalId:"CREATECATEGORY",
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

  loadData() {
    this.sectionService.loadAllSections()
      .pipe(
        map((sections) => {
          if(sections) {
            return sections.map((section) => ({
              id: section.id,
              title: section.title,
              code: section.code,
              curriculumProgram: section.curriculumProgram,
              curriculumOutcome: section.curriculumOutcome,
              employees: section.employees,
              active: section.active
            }));
          } else {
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
    this.programService.loadAllPrograms()
      .pipe(
        map((programs) => {
          if(programs) {
            return programs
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
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.programs = data;
      });
  }

  loadOutcomes(){
    this.outcomeService.loadAllOutcomes()
      .pipe(
        map((outcomes) => {
          if(outcomes) {
            return outcomes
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
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.outcomes = data;
      });
  }

  createSection(){
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum section data"));
      return;
    }
    this.sectionService.createSection(this.sectionForm.value)
      .subscribe({
        next: (section) => {
          if(section) {
            this.toastr.success(this.translateService.instant("Section successfully created"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant(error.message);
          if(error.error && error.error.message) {
            errorMessage +=  `. ${error.error.message}`;
          }
          this.toastr.error(errorMessage, undefined,{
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
      if(result) {
        this.deleteSection(id);
      }
    })
  }

  deleteSection(id: number) {
    this.sectionService.deleteSection(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Section successfully deleted"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
        this.loadData();
      });
  }

  deactivateSection(id: number, status: boolean) {
    this.sectionService.deactivateSection(id,status)
      .subscribe({
        next: (section) => {
          if(section){
            this.toastr.success(this.translateService.instant("Section successfully activated " + (section.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("section.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating section: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating section`;
          }
          this.toastr.error(errorMessage, undefined,{
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
    this.sectionForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
