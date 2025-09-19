import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {DomSanitizer} from "@angular/platform-browser";
import {ApplicantDetailsInterface} from "../interfaces/applicant-details-interface";
import {JobVacantInterface} from "../interfaces";
import {BreadcrumbComponent} from "../../../../core/layout/breadcrumb/breadcrumb.component";
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatIcon} from "@angular/material/icon";
import {MatList, MatListItem, MatListItemLine} from "@angular/material/list";
import {DatePipe, NgIf} from "@angular/common";
import {SearchableTableComponent} from "../../../../utilities/components/searchable-table/searchable-table.component";
import {TableActionInterface, TableDataItemInterface} from "../../../../utilities";
import {TableColumnHeader} from "../../../../utilities/interfaces/TableColumnHeader";
import {CreateButtonInterface} from "../../../../utilities/interfaces/CreateButtonInterface";
import {
  ConfirmationDialogComponent
} from "../../../../utilities/components/confirmation-dialog/confirmation-dialog.component";
import {VacancyApplicantService} from "../../services/vacancy-applicant/vacancy-applicant.service";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-job-vacant-applicants',
  standalone: true,
    imports: [
        BreadcrumbComponent,
        MatCard,
        MatCardContent,
        MatCardHeader,
        MatCardTitle,
        MatIcon,
        MatList,
        MatListItem,
        NgIf,
        DatePipe,
        MatListItemLine,
        SearchableTableComponent
    ],
  templateUrl: './job-vacant-applicants.component.html',
  styleUrl: './job-vacant-applicants.component.scss'
})
export class JobVacantApplicantsComponent implements OnInit {
  private readonly router = inject(Router); // Inject Router
  private readonly vacancyApplicantService = inject(VacancyApplicantService);

  vacantData: JobVacantInterface | null = null; // Initialize with null
  tableData: TableDataItemInterface[] = [];
  modalOpen: boolean = false;
  approveModalOpen: boolean = false;
  historyModalOpen: boolean = false;

  tableColumnHeaders: TableColumnHeader[] = [
    // { header: 'Date', value: 'createdDate' },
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
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer // Inject DomSanitizer
  ) {}

  ngOnInit(): void {
    const dataString = this.route.snapshot.paramMap.get('data'); // Get data from route parameter
    this.vacantData = dataString ? JSON.parse(dataString) : null; // Parse the JSON string
    if(this.vacantData){
      this.vacantData.applicants?.forEach(applicant=>{
        this.tableData.push(applicant)
      });
      console.log("Applicant Data:", this.vacantData);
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
          this.ngOnInit();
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
  }

  // Navigate to details component
  navigateToDetails(applicant: TableDataItemInterface) {
    this.router.navigate(['/human-resource/recruitment/applicant-details', { data: JSON.stringify(applicant) }]); // Pass data as a route parameter
  }
}
