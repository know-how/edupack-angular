import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {SectionService} from "../../services/section/section.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../../shared";
import {CreateButtonInterface} from "../../../../shared/interfaces/CreateButtonInterface";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {map} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {TableColumnHeader} from "../../../../shared/interfaces/TableColumnHeader";
import {DepartmentInterface, SectionInterface, SubDepartmentInterface} from "../interfaces";
import {SubDepartmentService} from "../../services/sub-department/sub-department.service";
import {
  ConfirmationDialogComponent
} from "../../../../shared/components/confirmation-dialog/confirmation-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {SelectDisplayInterface} from "../../../../shared/interfaces/SelectDisplayInterface";

@Component({
  selector: 'app-section',
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss'
})
export class SectionComponent implements OnInit{
  private readonly sectionService = inject(SectionService);
  private readonly subDepartmentService = inject(SubDepartmentService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  subDepartments: SubDepartmentInterface[] = [];
  fieldName: string ='subDepartment'
  modalMode: 'create' | 'edit' = 'create';
  selectedSectionId: number | null = null;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Sub Department', value: 'subDepartment.name' },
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
        this.openDeleteConfirmationDialog(data['id'], data['name']);
      },
    },
  ];
  createButton: CreateButtonInterface = {
    label: "Add Section",
    icon: "ti-plus",
    function: () => {
      this.openModal();
    }
  };

  sectionForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    this.sectionForm = this.formBuilder.group({
      code: ['', [Validators.required/*, Validators.email*/]],
      name: ['', [Validators.required/*, Validators.email*/]],
      subDepartment: ['', [Validators.required/*, Validators.email*/]],
      description: ['', [Validators.required/*, Validators.email*/]],
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.loadSubDeparmentsData();

  }

  loadData() {
    this.sectionService.loadAllSections()
      .pipe(
        map((sections) => {
          if(sections) {
            return sections.map((section) => ({
              id: section.id,
              name: section.name,
              code: section.code,
              subDepartment: section.subDepartment,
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

  loadSubDeparmentsData() {
    this.subDepartmentService.loadAllSubDepartments()
      .pipe(
        map((subDepartments) => {
          if(subDepartments) {
            return subDepartments.map((subDepartment) => ({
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

  createSection(){
    if (!this.sectionForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }
    if(this.modalMode === 'create'){
      this.sectionService.createSection(this.sectionForm.value)
        .subscribe({
          next: (section) => {
            if(section) {
              this.toastr.success(this.translateService.instant("Section successfully created."), undefined,{
                progressBar: true,
                positionClass: 'toast-top-right',
              })
            }
            this.loadData();
            this.closeModal();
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
    } else {
      if(this.selectedSectionId){
        this.sectionService.updateSection(this.selectedSectionId, this.sectionForm.value)
          .subscribe({
            next: (section) => {
              if(section) {
                this.toastr.success(this.translateService.instant("Section successfully updated."), undefined,{
                  progressBar: true,
                  positionClass: 'toast-top-right',
                })
              }
              this.loadData();
              this.closeModal();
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
    }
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
          this.loadData();
        }
      });
  }

  deactivateSection(id: number, status: boolean) {
    this.sectionService.deactivateSection(id,status)
      .subscribe({
        next: (section) => {
          if(section){
            this.toastr.success(this.translateService.instant("Section successfully " + (section.active ? "activated": "deactivated")), undefined,{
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
      this.selectedSectionId = data['id'];
      this.sectionForm.patchValue(data);
    } else {
      this.modalMode = 'create';
      this.selectedSectionId = null;
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
