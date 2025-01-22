import {Component, DestroyRef, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {TableActionInterface, TableDataItemInterface} from "../../../shared";
import {CategoryService} from "../services/curriculum-category/category.service";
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

@Component({
  selector: 'app-curriculum-category',
  templateUrl: './curriculum-category.component.html',
  styleUrl: './curriculum-category.component.scss'
})
export class CurriculumCategoryComponent implements OnInit{
  private readonly categoryService = inject(CategoryService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  modalOpen: boolean = false;
  tableData: TableDataItemInterface[] = [];
  modalMode: 'create' | 'edit' = 'create';

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Category', value: 'category' },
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
        this.deactivateCategory(data['id'], data['active']);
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
    label: "Add Category",
    icon: "ti-plus",
    modalId:"CREATECATEGORY",
    function: () => {
      this.openModal();
    }
  }];

  categoryForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    this.categoryForm = this.formBuilder.group({
      category: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.categoryService.loadAllCategories()
      .pipe(
        map((categories) => {
          console.log(categories)
          if(categories) {
            return categories.map((category) => ({
              id: category.id,
              category: category.category,
              description: category.description,
              active: category.active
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

  createCategory(){
    if (!this.categoryForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum category data"));
      return;
    }
    this.categoryService.createCategory(this.categoryForm.value)
      .subscribe({
        next: (category) => {
          if(category) {
            this.toastr.success(this.translateService.instant("Category successfully created"), undefined,{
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
        this.deleteCategory(id);
      }
    })
  }

  deleteCategory(id: number) {
    this.categoryService.deleteCategory(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Category successfully deleted"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
        this.loadData();
      });
  }

  deactivateCategory(id: number, status: boolean) {
    this.categoryService.deactivateCategory(id,status)
      .subscribe({
        next: (category) => {
          if(category){
            this.toastr.success(this.translateService.instant("Category successfully "+ (category.active ? "activated": "deactivated")), undefined,{
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage =  this.translateService.instant("category.updateFailed");
          if(error.error && error.error.message) {
            errorMessage = `Error deactivating category: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating category`;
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
    this.categoryForm.reset();

    if(data) {
      this.modalMode = 'edit';
      this.categoryForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  closeModal(){
    this.modalOpen = false;
  }
}
