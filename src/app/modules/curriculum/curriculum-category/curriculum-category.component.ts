import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { DataGridComponent } from "../../../shared/ui/data-grid/data-grid.component";
import { BreadcrumbComponent } from "../../../core/layout/breadcrumb/breadcrumb.component";
import { WindowModalComponent } from "../../../utilities/components/window-modal/window-modal.component";
import { TableActionInterface, TableDataItemInterface } from "../../../utilities";
import { CurriculumCategoryService } from "../services/curriculum-category/curriculum-category.service";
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
import { PaginationSearchAndSort } from "../../../utilities/PaginationSearchAndSort";

@Component({
  selector: 'app-curriculum-category',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    DataGridComponent,
    BreadcrumbComponent,
    WindowModalComponent,
  ],
  templateUrl: './curriculum-category.component.html',
  styleUrl: './curriculum-category.component.scss'
})
export class CurriculumCategoryComponent extends PaginationSearchAndSort implements OnInit {
  private readonly categoryService = inject(CurriculumCategoryService);

  private readonly destroyRef = inject(DestroyRef);

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Category', value: 'category' },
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
        this.deactivateCategory(data['id'], data['active']);
      },
    },
    {
      label: "Delete",
      icon: "delete",
      color: "warn",
      function: (data: TableDataItemInterface) => {
        this.openDeleteConfirmationDialog(data['id'], data['category']);
      },
    },
  ];

  createButton: CreateButtonInterface[] = [{
    label: "Add Category",
    icon: "add_circle",
    modalId: "CREATECATEGORY",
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
    super();
    this.categoryForm = this.formBuilder.group({
      category: ['', [Validators.required]],
      description: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.categoryService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((categories) => {
          if (categories && categories.content) {
            this.totalElements = categories.totalElements;
            this.pageSize = categories.size;
            this.pageIndex = categories.number;
            return categories.content.map((category) => ({
              id: category.id,
              category: category.category,
              description: category.description,
              active: category.active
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

  createCategory() {
    if (!this.categoryForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate curriculum category data"));
      return;
    }
    const request = this.modalMode === 'edit' && this.currentCategoryId
      ? this.categoryService.update(this.currentCategoryId, this.categoryForm.value)
      : this.categoryService.create(this.categoryForm.value);

    request
      .subscribe({
        next: (category) => {
          if (category) {
            this.toastr.success(this.translateService.instant(
              this.modalMode === 'edit' ? "Category successfully updated" : "Category successfully created"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.categoryForm.reset();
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
        this.deleteCategory(id);
      }
    })
  }

  deleteCategory(id: number) {
    this.categoryService.softDelete(id)
      .subscribe(() => {
        this.toastr.success(this.translateService.instant("Category successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateCategory(id: number, status: boolean) {
    this.categoryService.activateOrDeactivate(id, status)
      .subscribe({
        next: (category) => {
          if (category) {
            this.toastr.success(this.translateService.instant("Category successfully " + (category.active ? "activated" : "deactivated")), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("category.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating category: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating category`;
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
    this.categoryForm.reset();
    this.currentCategoryId = data ? data['id'] : null;

    if (data) {
      this.modalMode = 'edit';
      this.categoryForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }
  }

  currentCategoryId: number | null = null;

  closeModal() {
    this.modalOpen = false;
  }
}
