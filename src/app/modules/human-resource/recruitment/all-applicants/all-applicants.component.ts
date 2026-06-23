import { Component, inject, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router'; // Import Router
import { VacancyApplicantService } from "../../services/vacancy-applicant/vacancy-applicant.service";
import { PaginationSearchAndSort, TableActionInterface, TableDataItemInterface } from "../../../../utilities";
import { TableColumnHeader } from "../../../../utilities/interfaces/TableColumnHeader";
import { CreateButtonInterface } from "../../../../utilities/interfaces/CreateButtonInterface";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import { MatDialog } from "@angular/material/dialog";
import { map } from "rxjs";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import { WindowInteractionService } from "../../../../core/layout/services/window-interaction.service";

@Component({
  selector: 'app-all-applicants',
  templateUrl: './all-applicants.component.html',
  styleUrl: './all-applicants.component.scss',
  standalone: false
})
export class AllApplicantsComponent extends PaginationSearchAndSort implements OnInit {
  private readonly vacancyApplicantService = inject(VacancyApplicantService);
  private readonly router = inject(Router); // Inject Router
  private readonly windowInteractionService = inject(WindowInteractionService);

  @ViewChild('createGradeTemplate') createGradeTemplate!: TemplateRef<any>;


  approveModalOpen: boolean = false;
  historyModalOpen: boolean = false;

  tableColumnHeaders: TableColumnHeader[] = [
    { header: 'Date', value: 'createdDate' },
    { header: 'Firstname', value: 'firstname' },
    { header: 'Lastname', value: 'lastname' },
    { header: 'Gender', value: 'gender' },
    { header: 'Stage', value: 'priority' },
    { header: 'Status', value: 'active' }
  ];

  tableActions: TableActionInterface[] = [
    {
      label: "Details",
      icon: "ti-layout-cta-btn-left",
      color: "accent",
      function: (data: TableDataItemInterface) => {
        this.navigateToDetails(data); // Pass the entire data object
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

  createButton: CreateButtonInterface[] = [];

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    super();
  }

  ngOnInit(): void {
    this.loadData();
  }

  override loadData() {
    this.vacancyApplicantService.loadAllApplicants()
      .pipe(
        map((applicants) => {
          console.log(applicants)
          if (applicants) {
            return applicants.map((applicant) => ({
              id: applicant.id,
              createdDate: applicant.createdDate,
              vacancies: applicant.vacancies,
              title: applicant.title,
              status: applicant.status,
              gender: applicant.gender,
              maritalStatus: applicant.maritalStatus,
              firstname: applicant.firstname,
              middlename: applicant.middlename,
              lastname: applicant.lastname,
              email: applicant.email,
              phoneNumber: applicant.phoneNumber,
              nationalId: applicant.nationalId,
              nationality: applicant.nationality,
              resume: applicant.resume,
              dateOfBirth: applicant.dateOfBirth,
              address: applicant.address,
              educations: applicant.educations,
              skills: applicant.skills,
              experiences: applicant.experiences,
              employmentStatus: applicant.employmentStatus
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
        this.deleteApplicant(id);
      }
    });
  }

  deleteApplicant(id: number) {
    this.vacancyApplicantService.deleteApplicant(id)
      .subscribe((value) => {
        if (value) {
          this.toastr.success(this.translateService.instant("Recruitment approval stage successfully deleted"), undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.loadData();
        }
      });
  }

  handleOpenModal(modalId: string) {
    if (modalId === "APPROVEAPPLICANT") {
      this.approveModal();
    } else if (modalId === "ADDPRIORITY") {
      this.historyModal();
    }
  }

  openModal(data?: TableDataItemInterface) {
    this.modalOpen = true;
  }

  approveModal(data?: TableDataItemInterface) {
    this.approveModalOpen = true;
  }

  historyModal(data?: TableDataItemInterface) {
    this.historyModalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
    this.approveModalOpen = false;
    this.historyModalOpen = false;
    this.windowInteractionService.closeModal();
  }

  // Navigate to details component
  navigateToDetails(applicant: TableDataItemInterface) {
    this.router.navigate(['/human-resource/recruitment/applicant-details', { data: JSON.stringify(applicant) }]); // Pass data as a route parameter
  }
}
