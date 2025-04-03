import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {ProgramService} from "../services/curriculum-program/program.service";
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
import {CurriculumOutcomeInterface} from "../interfaces";
import {OutcomeService} from "../services/curriculum-outcome/outcome.service";
import {SubDepartmentService} from "../../human-resource/services/sub-department/sub-department.service";
import {SubDepartmentInterface} from "../../human-resource/hr/interfaces";
import {StudyMode} from "../../../shared/enums/Enums";

@Component({
  selector: 'app-curriculum-program',
  templateUrl: './curriculum-program.component.html',
  styleUrl: './curriculum-program.component.scss'
})
export class CurriculumProgramComponent implements OnInit{
  private readonly programService = inject(ProgramService);
  private readonly outcomeService = inject(OutcomeService);
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  outcomes: CurriculumOutcomeInterface[] = [];
  subDepartments : SubDepartmentInterface[] = [];
  studyMode : any [] = [];
  modalMode: 'create' | 'edit' = 'create';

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
        this.deactivateProgram(data['id'], data['active']);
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
    label: "Add Program",
    icon: "ti-plus",
    modalId:"CREATEPROGRAM",
    function: () => {
      this.openModal();
    }
  }];

  programForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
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

  loadData() {
    this.programService.loadAllPrograms()
      .pipe(
        map((programs) => {
          if(programs) {
            return programs.map((program) => ({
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
        this.tableData = data;
      });
  }

  loadCategories() {
    this.outcomeService.loadAllOutcomes()
      .pipe(
        map((outcomes) => {
          if(outcomes) {
            return outcomes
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
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.outcomes = data;
      });
  }

  loadSubDepartments() {
    this.subDepartmentService.loadAllSubDepartments()
      .pipe(
        map((subDepartments) => {
          if(subDepartments) {
            return subDepartments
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
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.subDepartments = data;
      });
  }

  createProgram(){
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum program data"));
      return;
    }
    this.programService.createProgram(this.programForm.value)
      .subscribe({
        next: (program) => {
          if(program) {
            this.toastr.success(this.translateService.instant("Program successfully created"), undefined,{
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
        this.deleteProgram(id);
      }
    })
  }

  deleteProgram(id: number) {
    this.programService.deleteProgram(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Program successfully deleted"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
        this.loadData();
      });
  }

  deactivateProgram(id: number, status: boolean) {
    this.programService.deactivateProgram(id,status)
      .subscribe({
        next: (program) => {
          if(program){
            this.toastr.success(this.translateService.instant("Program successfully activated " + (program.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("program.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating program: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating program`;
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
    this.programForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.programForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
