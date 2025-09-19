import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {RubicService} from "../services/curriculum-rubic/rubic.service";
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
import {PaginationSearchAndSort} from "../../../utilities/PaginationSearchAndSort";

@Component({
    selector: 'app-curriculum-rubic',
    templateUrl: './curriculum-rubic.component.html',
    styleUrl: './curriculum-rubic.component.scss',
    standalone: false
})
export class CurriculumRubicComponent extends PaginationSearchAndSort implements OnInit{
  private readonly rubicService = inject(RubicService);

  private readonly destroyRef = inject(DestroyRef);


  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Rubic', value: 'rubic' },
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
        this.deactivateRubic(data['id'], data['active']);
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
    label: "Add Rubic",
    icon: "add_circle",
    modalId:"CREATECATEGORY",
    function: () => {
      this.openModal();
    }
  }];

  rubicForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.rubicForm = this.formBuilder.group({
      rubic: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.rubicService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((rubics) => {
          if(rubics && rubics.content) {
            this.totalElements = rubics.totalElements;
            this.pageSize = rubics.size;
            this.pageIndex = rubics.number;
            return rubics.content.map((rubic) => ({
              id: rubic.id,
              title: rubic.title,
              level: rubic.level,
              gradingCriteria: rubic.gradingCriteria,
              description: rubic.description,
              active: rubic.active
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

  createRubic(){
    if (!this.rubicForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum rubic data"));
      return;
    }
    this.rubicService.create(this.rubicForm.value)
      .subscribe({
        next: (rubic) => {
          if(rubic) {
            this.toastr.success(this.translateService.instant("Rubic successfully created"), undefined,{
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
        this.deleteRubic(id);
      }
    })
  }

  deleteRubic(id: number) {
    this.rubicService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Rubic successfully deleted"), undefined,{
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateRubic(id: number, status: boolean) {
    this.rubicService.activateOrDeactivate(id,status)
      .subscribe({
        next: (rubic) => {
          if(rubic){
            this.toastr.success(this.translateService.instant("Rubic successfully activated " + (rubic.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("rubic.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating rubic: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating rubic`;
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
    this.rubicForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.rubicForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
