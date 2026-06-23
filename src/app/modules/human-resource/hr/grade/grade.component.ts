import { Component, DestroyRef, inject, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { WindowInteractionService } from '../../../../core/layout/services/window-interaction.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GradeService } from '../../services/grade/grade.service';
import { TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { GroupService } from "../../../system-admin/service/groups/group.service";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { map } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { MatDialog } from "@angular/material/dialog";
import { PaginationSearchAndSort } from "../../../../utilities/PaginationSearchAndSort";
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { SearchableTableComponent } from '../../../../utilities/components/searchable-table/searchable-table.component';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-grade',
  templateUrl: './grade.component.html',
  styleUrl: './grade.component.scss',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    SearchableTableComponent,
    BreadcrumbComponent,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class GradeComponent extends PaginationSearchAndSort implements OnInit {
  private readonly gradeService = inject(GradeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly windowInteractionService = inject(WindowInteractionService);

  @ViewChild('createGradeTemplate') createGradeTemplate!: TemplateRef<any>;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Grade', value: 'grade' },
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
        this.deactivateGrade(data['id'], data['active']);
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
    label: "Add Grade",
    icon: "add_circle",
    modalId: "CREATEGRADE",
    function: () => {
      this.openModal();
    }
  }];

  gradeForm!: FormGroup;
  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
    this.gradeForm = this.formBuilder.group({
      grade: ['', [Validators.required/*, Validators.email*/]]
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.gradeService.getPage(
      this.pageIndex,
      this.pageSize,
      this.searchQuery,
      this.currentSort
    )
      .pipe(
        map((pageData) => {
          if (pageData && pageData.content) {
            this.totalElements = pageData.totalElements;
            this.pageSize = pageData.size;
            this.pageIndex = pageData.number;
            return pageData.content.map((grade) => ({
              id: grade.id,
              grade: grade.grade,
              active: grade.active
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

  createGrade() {
    if (!this.gradeForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate group data"));
      return;
    }
    this.gradeService.create(this.gradeForm.value)
      .subscribe({
        next: (grade) => {
          if (grade) {
            console.log("Grade created", grade);
            this.toastr.success(this.translateService.instant("Grade successfully created"), undefined, {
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
        this.deleteGrade(id);
      }
    })
  }

  deleteGrade(id: number) {
    this.gradeService.softDelete(id)
      .subscribe((value) => {
        this.toastr.success(this.translateService.instant("Grade successfully deleted"), undefined, {
          progressBar: true,
          positionClass: 'toast-top-right',
        });
        this.loadData();
      });
  }

  deactivateGrade(id: number, status: boolean) {
    this.gradeService.activateOrDeactivate(id, status)
      .subscribe({
        next: (grade) => {
          if (grade) {
            this.toastr.success(this.translateService.instant("Grade successfully activated"), undefined, {
              progressBar: true,
              positionClass: 'toast-top-right',
            });
            this.loadData();
          }
        },
        error: (error: HttpErrorResponse) => {
          let errorMessage = this.translateService.instant("grade.updateFailed");
          if (error.error && error.error.message) {
            errorMessage = `Error deactivating grade: ${error.error.message}`;
          } else {
            errorMessage = `Error deactivating grade`;
          }
          this.toastr.error(errorMessage, undefined, {
            progressBar: true,
            positionClass: 'toast-bottom-right',
          });
        }
      });

  }

  openModal(data?: TableDataItemInterface) {
    this.gradeForm.reset();

    if (data) {
      this.modalMode = 'edit';
      this.gradeForm.patchValue(data);
    } else {
      this.modalMode = 'create';
    }

    this.windowInteractionService.openModal({
      title: this.modalMode === 'create' ? 'Create Grade' : 'Edit Grade',
      template: this.createGradeTemplate
    });
  }

  closeModal() {
    this.windowInteractionService.closeModal();
  }
}
