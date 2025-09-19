import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CourseService} from "../services/curriculum-course/course.service";
import {TableActionInterface, TableDataItemInterface} from "../../../utilities";
import {TableColumnHeader} from "../../../utilities/interfaces/TableColumnHeader";
import {CreateButtonInterface} from "../../../utilities/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {
  ConfirmationDialogComponent
} from "../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import {CurriculumProgramComponent} from "../curriculum-program/curriculum-program.component";
import {CurriculumOutcomeInterface, CurriculumProgramInterface} from "../interfaces";
import {EmployeeInterface} from "../../human-resource/hr/interfaces";
import {ProgramService} from "../services/curriculum-program/program.service";
import {OutcomeService} from "../services/curriculum-outcome/outcome.service";
import {PaginationSearchAndSort} from "../../../utilities/PaginationSearchAndSort";

@Component({
    selector: 'app-curriculum-course',
    templateUrl: './curriculum-course.component.html',
    styleUrl: './curriculum-course.component.scss',
    standalone: false
})
export class CurriculumCourseComponent extends PaginationSearchAndSort implements OnInit{
  private readonly courseService = inject(CourseService);
  private readonly programService = inject(ProgramService);
  private readonly outcomeService = inject(OutcomeService);

  private readonly destroyRef = inject(DestroyRef);

  curriculumPrograms: CurriculumProgramInterface[] = [];
  curriculumOutcomes: CurriculumOutcomeInterface[] = [];
  instructors: EmployeeInterface[] = [];


  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Title', value: 'title' },
    { header: 'Syllabus', value: 'syllabus' },
    { header: 'Curriculum Program', value: 'name' },
    { header: 'Curriculum Outcome', value: 'title' },
    { header: 'Curriculum Instructor', value: 'name' },
    { header: 'Description', value: 'description' },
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
        this.deactivateCourse(data['id'], data['active']);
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
    label: "Add Course",
    icon: "add_circle",
    modalId:"CREATECOURSE",
    function: () => {
      this.openModal();
    }
  }];

  courseForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.courseForm = this.formBuilder.group({
      code: ['', [Validators.required]],
      title: ['', [Validators.required]],
      syllabus: ['', [Validators.required]],
      curriculumProgram: ['', [Validators.required]],
      curriculumOutcome: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadPrograms();
    this.loadOutcomes();
  }

  loadData() {
    this.courseService.loadAllCourses()
      .pipe(
        map((categories) => {
          if(categories) {
            return categories.map((course) => ({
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
    this.programService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((programs) => {
          if(programs && programs.content) {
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
        this.curriculumPrograms = data;
      });
  }

  loadOutcomes(){
    this.outcomeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((outcomes) => {
          if(outcomes) {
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
        this.curriculumOutcomes = data;
      });
  }

  createCourse(){
    if (!this.courseForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum course data"));
      return;
    }
    this.courseService.createCourse(this.courseForm.value)
      .subscribe({
        next: (course) => {
          if(course) {
            this.toastr.success(this.translateService.instant("Course successfully created"), undefined,{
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
        this.deleteCourse(id);
      }
    })
  }

  deleteCourse(id: number) {
    this.courseService.deleteCourse(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Course successfully deleted"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
        this.loadData();
      });
  }

  deactivateCourse(id: number, status: boolean) {
    this.courseService.deactivateCourse(id,status)
      .subscribe({
        next: (course) => {
          if(course){
            this.toastr.success(this.translateService.instant("Course successfully activated " + (course.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("course.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating course: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating course`;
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
    this.courseForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.courseForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
