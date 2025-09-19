import {Component, inject} from '@angular/core';
import {AdmissionProgramServiceService} from "../service/program/admission-program.service.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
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

@Component({
    selector: 'app-admission-program',
    templateUrl: './admission-program.component.html',
    styleUrl: './admission-program.component.scss',
    standalone: false
})
export class AdmissionProgramComponent {
  private readonly programService = inject(AdmissionProgramServiceService);
  private readonly formBuilder = inject(FormBuilder);

  tableData: TableDataItemInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';
  modalOpen: boolean = false;

  programForm!: FormGroup;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Code', value: 'code' },
    { header: 'Name', value: 'name' },
    { header: 'Status', value: 'active' }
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
    modalId:"CREATEDEPARTMENT",
    function: () => {
      this.openModal();
    }
  }];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    this.programForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
    });
  }

  ngOnInit(){
    this.loadData();
  }

  loadData() {
    this.programService.loadAllPrograms()
      .pipe(
        map((programs) => {
          if(programs) {
            return programs.map((program) => ({
              id: program.id,
              name: program.name,
              description: program.description,
              active: program.active,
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

  createProgram(){
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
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
          console.error("API error", error);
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

  updateProgram(){
    if (!this.programForm.valid) {
      this.toastr.error(this.translateService.instant("program.formInvalid"));
      return;
    }
    this.programService.createProgram(this.programForm.value)
      .subscribe({
        next: (program) => {
          if(program) {
            this.toastr.success(this.translateService.instant("program.createSuccessMessage"), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
          }
          this.loadData();
        },
        error: (error: HttpErrorResponse) => {
          console.error("API error", error);
          let errorMessage = this.translateService.instant("program.createFailed");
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
          this.toastr.success(this.translateService.instant("Program successfully deleted"), undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.loadData();
        }
      });
  }

  deactivateProgram(id: number, status: boolean) {
    this.programService.deactivateProgram(id,status)
      .subscribe({
        next: (program) => {
          if(program){
            this.toastr.success(this.translateService.instant("Program successfully " + (program.active ? "activated": "deactivated")), undefined,{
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
