import {Component, inject, OnInit} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {ApplicantDetailsInterface} from "../interfaces/applicant-details-interface";
import {TableDataItemInterface} from "../../../../shared";
import {DomSanitizer, SafeResourceUrl} from "@angular/platform-browser";
import {FileService} from "../../../../services/file/file.service";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ApprovalStatus, Gender} from "../../../../shared/enums/Enums";
import {RecruitmentApprovalStageService} from "../../services/recruitment-approval/recruitment-approval-stage.service";
import {ApplicantJobVacantStageHistoryInterface} from "../interfaces/ApplicantJobVacantStageHistoryInterface";
import {forkJoin} from "rxjs";
import {RecruitmentApplicantApprovalStageInterface} from "../interfaces";


@Component({
  selector: 'app-applicant-details',
  templateUrl: './applicant-details.component.html',
  styleUrls: ['./applicant-details.component.scss']
})
export class ApplicantDetailsComponent implements OnInit{
  private readonly fileService = inject(FileService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly recruitmentApprovalStageService = inject(RecruitmentApprovalStageService);

  applicantData: ApplicantDetailsInterface | null = null; // Initialize with null
  pdfUrl: SafeResourceUrl | null = null;
  historyModal: boolean = false;
  approveModal: boolean = false;
  selectedVacant: number = 0;

  user : any;

  finalStage : RecruitmentApplicantApprovalStageInterface | null = null;

  approvalStatus: any[] = [];
  approvalHistory: any[] = [];

  approveForm!: FormGroup;

  // tableActions: TableActionInterface[] = [
  //   {
  //     label: "Approve",
  //     icon: "ti-pencil-alt",
  //     color: "accent",
  //     function: (data: TableDataItemInterface) => {
  //       // this.openModal(data);
  //     },
  //   },
  //   {
  //     label: "Approve",
  //     icon: "ti-pencil-alt",
  //     color: "accent",
  //     function: (data: TableDataItemInterface) => {
  //       // this.openModal(data);
  //     },
  //   }
  // ];
  vacantTableData: TableDataItemInterface[] = [];

  constructor(
    private translateService: TranslateService,
    private route: ActivatedRoute,
    private toastr: ToastrService,
    private dialog: MatDialog,
    private sanitizer: DomSanitizer // Inject DomSanitizer
    ) {
    this.approveForm = this.formBuilder.group({
      outcome: ['', [Validators.required]],
      comment: ['', [Validators.nullValidator]],
    });
  }

  ngOnInit(): void {

    this.approvalStatus = Object.values(ApprovalStatus).filter(value => isNaN(Number(value)));

    const dataString = this.route.snapshot.paramMap.get('data'); // Get data from route parameter
    this.applicantData = dataString ? JSON.parse(dataString) : null; // Parse the JSON string

    if (this.applicantData) {

      this.user = JSON.parse(localStorage.getItem('decoded_token') || '{}');
      const filename = this.getFilenameFromPath(this.applicantData.resume);
      const directory = this.applicantData.resume.split('\\').at(1) || '';

      this.fileService.getFile(filename,directory).subscribe((data)=>{
        console.log(data)
      })

      const resumeURL = `/v1/system-files/${directory}/${filename}`; // API endpoint
      this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(resumeURL);

      this.vacantTableData = this.applicantData.vacancies;

      const observables = this.vacantTableData.map((vacant: any) => {
        const params = {
          applicantId: this.applicantData?.id, // Replace with the actual applicantId
          vacantId: vacant.id // Replace with the correct vacant ID property
        };
        return this.recruitmentApprovalStageService.getApplicantJobVacantStageAndHistories(params);
      });

      this.recruitmentApprovalStageService.getRecruitmentFinalStage().subscribe(data=>{
        this.finalStage = data;
      })

      forkJoin(observables).subscribe(
        // 'results' will be an ARRAY, ordered the same as 'observables'
        (results: Array<ApplicantJobVacantStageHistoryInterface | null>) => { // <-- Corrected Type: Array of results
          console.log('Results from forkJoin:', results); // Log the array of results

          // Iterate through the original data and assign the corresponding result
          this.vacantTableData.forEach((vacant: any /* Vacant */, index: number) => {
            // The result for vacantTableData[index] is at results[index]
            vacant.stageAndHistories = results[index]; // <-- Direct assignment using the index
          });

          console.log('Final vacant table data with histories:', this.vacantTableData);
        },
        (error) => {
          // This error handler catches errors from ANY of the observables in the forkJoin
          console.error('Error fetching one or more stage histories:', error);
          // Optionally: Set a flag, show a user message, etc.
        }
      );

    } else {
      this.pdfUrl = null;
      console.warn("Applicant data not found in route."); // Handle the case where data is missing
    }
  }

  approvalHistoryModal(vacantId: number | null | undefined){
    try {
      if (vacantId != null || vacantId != undefined){
        const stageData = this.findObjectByStageId(this.vacantTableData, vacantId);
        console.log(stageData.stageAndHistories)
        this.approvalHistory = stageData.stageAndHistories.recruitmentApprovalStageHistoryList;
        this.historyModal= true;
        this.selectedVacant = vacantId;
      }else {
        throw new Error('Please select vacant to view history');
      }
    }catch (e) {
      this.toastr.success(this.translateService.instant("Failed to open approval history"), undefined, {
        progressBar: true,
        positionClass: 'toast-top-right',
      });
    }
  }

  approveApplicantModal(vacantId: number | null | undefined){
    try {
      if (vacantId != null || vacantId != undefined){
        this.approveModal= true;
        this.selectedVacant = vacantId;
      }else {
        throw new Error('Please select vacant to approve');
      }
    }catch (e) {
      this.toastr.success(this.translateService.instant("Failed to open approval history"), undefined, {
        progressBar: true,
        positionClass: 'toast-top-right',
      });
    }
  }

  approveApplicantForVacant(){
    if (this.approveForm.valid && this.selectedVacant) {
      const formValues = { ...this.approveForm.value };
      const stageData = this.findObjectByStageId(this.vacantTableData, this.selectedVacant)
      formValues.vacant = this.selectedVacant;
      formValues.applicant = this.applicantData?.id;
      formValues.approver = this.user.userId;
      formValues.stage = stageData?.stageAndHistories.recruitmentApplicantJobVacantStage.stage.id;

      // Debugging
      // console.log("stage:", stageData);
      console.log("Form Values with vacantId:", formValues);

      this.recruitmentApprovalStageService.createRecruitmentApprovalStageHistory(formValues)
        .subscribe({
          next: (approvalHistory) => {
            if (approvalHistory){
              this.toastr.success(this.translateService.instant(`You have ${formValues.option} applicant ${this.applicantData?.firstname} ${this.applicantData?.lastname}.`), undefined,{
                progressBar: true,
                positionClass: 'toast-top-right',
              });

              this.approveModal= false;
              this.closeModal();
              this.approveForm.reset();
            }
          }
        })

    } else {
      this.toastr.error("Form is invalid or selectedVacant is missing.", undefined,{
        progressBar: true,
        positionClass: 'toast-bottom-right',
      });
      this.approveForm.markAllAsTouched();
    }
    // console.log(this.approveForm.value);
    // console.log(this.selectedVacant);
  }

  downloadResume() {
    if (this.applicantData?.resume) {
      window.open(this.applicantData.resume, '_blank'); // Open in a new tab for download
    } else {
      console.warn("No resume available to download.");
    }
  }

  getFilenameFromPath(path: string): string {
    return path.split('\\').pop() || '';
  }

  closeModal(){
    this.historyModal = false;
    this.approveModal = false;
  }

  findObjectByStageId(data: any, vacantId: number) {
    if (!Array.isArray(data)) {
      console.error("Input data must be an array.");
      return null;
    }

    for (const obj of data) {
      if (
        obj &&
        obj.id === vacantId
      ) {
        return obj;
      }
    }

    return null; // Return null if no matching object is found
  }

  isFinalStage(vacant: any): boolean { // Use specific type VacantData if available
    // Check if necessary data exists before comparison
    if (!vacant || !this.finalStage) {
      return false;
    }
    // Perform the comparison safely
    return vacant?.['stageAndHistories']?.recruitmentApplicantJobVacantStage?.stage?.id === this.finalStage?.id;
  }

  get shouldShowInterviewsTab(): boolean {
    // Check if data is loaded
    if (!this.vacantTableData || !this.finalStage) {
      return false;
    }
    // Use .some() to check if at least one vacancy meets the condition
    return this.vacantTableData.some(vacant => this.isFinalStage(vacant));
  }

  scheduleInterview(vacantId: number | null | undefined) {
    console.log("Schedule interview for vacantId:", vacantId);
    // Implement logic to open scheduling modal/navigate
    if (vacantId) {
      this.toastr.info(`Scheduling interview for vacancy ID: ${vacantId}`, 'Action Required');
    }
  }

  viewInterviewFeedback(vacantId: number | null | undefined) {
    console.log("View interview feedback for vacantId:", vacantId);
    // Implement logic to open feedback modal/navigate
    if (vacantId) {
      this.toastr.info(`Viewing feedback for vacancy ID: ${vacantId}`, 'Action Required');
    }
  }
}
