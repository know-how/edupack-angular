import {Component, inject, OnInit, OnDestroy} from '@angular/core'; // Import OnDestroy
import { ActivatedRoute } from '@angular/router';
import {ApplicantDetailsInterface} from "../interfaces/applicant-details-interface";
import {TableDataItemInterface} from "../../../../utilities";
import {DomSanitizer, SafeResourceUrl} from "@angular/platform-browser";
import {FileService} from "../../../../services/file/file.service";
import {TranslateService} from "@ngx-translate/core";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {FormBuilder, FormGroup, Validators, AbstractControl} from "@angular/forms"; // Import AbstractControl
import {ApprovalStatus, EmploymentStatus, Gender, Priority} from "../../../../utilities/enums/Enums";
import {RecruitmentApprovalStageService} from "../../services/recruitment-approval/recruitment-approval-stage.service";
import {forkJoin, map, startWith, Subject, takeUntil, combineLatest, Subscription, debounceTime, of} from "rxjs";
import {RecruitmentApplicantApprovalStageInterface} from "../interfaces";
import {ApplicantInterviewInterface} from "../interfaces/applicant-interview-inerface";
import {MatTableDataSource} from "@angular/material/table";
import {RecruitmentInterviewService} from "../../services/recruitment-interview/recruitment-interview.service";
import {catchError, switchMap} from "rxjs/operators";
import {HttpErrorResponse} from "@angular/common/http";


@Component({
    selector: 'app-applicant-details',
    templateUrl: './applicant-details.component.html',
    styleUrls: ['./applicant-details.component.scss'],
    standalone: false
})
export class ApplicantDetailsComponent implements OnInit, OnDestroy { // Implement OnDestroy
  private readonly fileService = inject(FileService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly recruitmentApprovalStageService = inject(RecruitmentApprovalStageService);
  private readonly recruitmentInterviewService = inject(RecruitmentInterviewService);
  private readonly sanitizer = inject(DomSanitizer); // Inject DomSanitizer via inject()
  private readonly translateService = inject(TranslateService);
  private readonly route = inject(ActivatedRoute);
  private readonly toastr = inject(ToastrService);
  private readonly dialog = inject(MatDialog);
  private subscriptions = new Subscription(); // Keep this if you add manual subscriptions
  public EmploymentStatus = EmploymentStatus;


  applicantData: ApplicantDetailsInterface | null = null; // Initialize with null
  pdfUrl: SafeResourceUrl | null = null;
  historyModal: boolean = false;
  approveModal: boolean = false;
  selectedVacant: number = 0;
  selectedVacantForAction: number = 0;

  otherReviewsDataSource = new MatTableDataSource<ApplicantInterviewInterface>();
  // Adjusted displayedColumns based on likely data and potential mapping
  displayedColumns: string[] = [
    'reviewer', // Keep reviewer
    'personality',
    'appearance',
    'confidence',
    'knowledge', // Added knowledge to the displayed columns
    'priority',
    'notes',
    'date'
  ];

  // Property to store calculated overall ratings
  overallRatings: {
    personality: number | null;
    appearance: number | null;
    confidence: number | null;
    knowledge: number | null;
    count: number; // Keep track of how many reviews contributed
  } = {
    personality: null,
    appearance: null,
    confidence: null,
    knowledge: null,
    count: 0
  };

  user: any; // Consider defining a specific interface for user

  finalStage: RecruitmentApplicantApprovalStageInterface | null = null;
  approvalStatus: any[] = [];
  // Subject to manage subscriptions that use takeUntil
  private destroy$ = new Subject<void>(); // For unsubscribing with takeUntil
  approvalHistory: any[] = [];

  approveForm!: FormGroup;
  interviewForm!: FormGroup;

  // Removed scoreChangesSubscription - takeUntil handles it
  private vacancySelectionSubscription: Subscription | null = null; // Keep for manual management if needed outside takeUntil scope

  vacantTableData: TableDataItemInterface[] = []; // Consider a more specific interface if possible

  constructor() { // Removed injected services from here as they use inject() now
    this.approveForm = this.formBuilder.group({
      outcome: ['', [Validators.required]],
      comment: ['', [Validators.nullValidator]], // Allow empty string or null
    });

    this.interviewForm = this.formBuilder.group({
      personalityScore: [null, [Validators.required, Validators.min(0), Validators.max(10)]],
      selectedVacancyId: [null, Validators.required],
      employee: [{ value: null, disabled: true }, Validators.required], // Holds logged-in user ID
      applicant: [{ value: null, disabled: true }, Validators.required], // Holds applicant ID
      appearanceScore: [null, [Validators.required, Validators.min(0), Validators.max(10)]],
      knowledgeScore: [null, [Validators.required, Validators.min(0), Validators.max(10)]],
      confidenceScore: [null, [Validators.required, Validators.min(0), Validators.max(10)]],
      notes: ['', Validators.required],
      priority: [{ value: null, disabled: true }, Validators.required] // Calculated value (string name)
    });
  }

  ngOnInit(): void {
    this.approvalStatus = Object.values(ApprovalStatus).filter(value => isNaN(Number(value)));

    this.user = JSON.parse(localStorage.getItem('decoded_token') || '{}');

    // Patch form with logged-in user's ID (assuming this is the reviewer/employee)
    if (this.user && this.user.userId) {
      this.interviewForm.patchValue({ employee: this.user.userId });
    }

    const dataString = this.route.snapshot.paramMap.get('data');
    try {
      this.applicantData = dataString ? JSON.parse(dataString) : null;
    } catch (e) {
      console.error("Error parsing applicant data from route:", e);
      this.applicantData = null;
      this.toastr.error("Failed to load applicant details.");
    }


    if (this.applicantData) {
      this.loadApplicantResume();
      this.loadVacancyData();
      // Patch form with applicant's ID
      this.interviewForm.patchValue({ applicant: this.applicantData.id });

      this.subscribeToScoreChanges(); // Calculates priority for the form
      this.subscribeToVacancySelection(); // Loads reviews for the table & calculates overall ratings

    } else {
      this.pdfUrl = null;
      console.warn("Applicant data not found in route or failed to parse.");
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next(); // Trigger unsubscription for observables using takeUntil(this.destroy$)
    this.destroy$.complete();
    this.vacancySelectionSubscription?.unsubscribe(); // Manually unsubscribe if needed
    this.subscriptions.unsubscribe(); // Unsubscribe any other manual subscriptions added
  }

  // --- Data Loading Methods ---
  loadApplicantResume(): void {
    // ... (no changes needed here) ...
    if (!this.applicantData?.resume) {
      console.warn("Resume path is missing.");
      this.pdfUrl = null;
      return;
    }
    const filename = this.getFilenameFromPath(this.applicantData.resume);
    const directoryParts = this.applicantData.resume.split('\\');
    const directory = directoryParts.length > 2 ? directoryParts[directoryParts.length - 2] : '';

    if (!filename || !directory) {
      console.error("Could not extract filename or directory from resume path:", this.applicantData.resume);
      this.pdfUrl = null;
      return;
    }
    const resumeURL = `/v1/system-files/${directory}/${filename}`; // Adjust endpoint as needed
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(resumeURL);
  }

  loadVacancyData(): void {
    // ... (using dot notation preference now) ...
    if (!this.applicantData) return;

    // Ensure vacancies is an array
    this.vacantTableData = Array.isArray(this.applicantData.vacancies) ? this.applicantData.vacancies : [];

    if (this.vacantTableData.length === 0) {
      console.log("Applicant has no associated vacancies.");
      this.updateInterviewTabVisibility(); // Ensure tab visibility is set correctly
      return;
    }

    // Fetch the final stage definition once
    const finalStageSub = this.recruitmentApprovalStageService.getRecruitmentFinalStage()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.finalStage = data;
        // Update tab visibility after final stage is loaded
        this.updateInterviewTabVisibility();
      });
    this.subscriptions.add(finalStageSub); // Manage subscription

    // Create observables to fetch stage history for each vacancy
    const observables = this.vacantTableData.map((vacant: any) => { // Use a specific type if available
      if (!vacant || typeof vacant.id === 'undefined') {
        console.warn("Skipping vacancy due to missing ID:", vacant);
        return of({ ...vacant, stageAndHistories: null, latestStageHistory: null }); // Return observable with null data for this entry
      }
      const params = {
        applicantId: this.applicantData?.id,
        vacantId: vacant.id
      };
      return forkJoin({
        stageAndHistories: this.recruitmentApprovalStageService.getApplicantJobVacantStageAndHistories(params).pipe(catchError(err => {
          console.error(`Error fetching stage/history for Vacant ${vacant.id}:`, err);
          return of(null); // Continue even if one fails
        })),
        latestStageHistory: this.recruitmentApprovalStageService.getRecruitmentLatestStageHistory(this.applicantData?.id, vacant.id).pipe(catchError(err => {
          console.error(`Error fetching latest history for Vacant ${vacant.id}:`, err);
          return of(null); // Continue even if one fails
        }))
      }).pipe(
        map(results => ({
          ...vacant,
          stageAndHistories: results.stageAndHistories,
          latestStageHistory: results.latestStageHistory
        }))
      );
    });

    // Execute all observables concurrently
    const vacancyDataSub = forkJoin(observables)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (updatedVacantData) => {
          this.vacantTableData = updatedVacantData.filter(v => v !== null); // Filter out potential nulls from errors
          this.updateInterviewTabVisibility(); // Check again after data is loaded
        },
        error: (error) => { // This might not be reached if inner catchErrors handle everything
          console.error('Error fetching one or more stage histories (forkJoin level):', error);
          this.toastr.error("Failed to load some vacancy details.", undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
          this.updateInterviewTabVisibility(); // Still update tab visibility
        }
      });
    this.subscriptions.add(vacancyDataSub); // Manage subscription
  }

  shouldShowInterviewsTab = false; // Initialize

  updateInterviewTabVisibility(): void {
    // Check if finalStage is loaded and if any vacant job is at the final stage
    this.shouldShowInterviewsTab = !!this.finalStage &&
      this.vacantTableData.some(vacant => this.isFinalStage(vacant));
    console.log("Should show interviews tab:", this.shouldShowInterviewsTab);
  }

  approvalHistoryModal(vacantId: number | null | undefined): void {
    // ... (logic seems okay, added null check for stageData) ...
    try {
      if (vacantId != null){
        const stageData = this.findObjectByVacantId(this.vacantTableData, vacantId);
        // Check nested properties carefully
        if (stageData?.stageAndHistories?.recruitmentApprovalStageHistoryList) {
          this.approvalHistory = stageData.stageAndHistories.recruitmentApprovalStageHistoryList;
          if (this.approvalHistory.length === 0) {
            console.log("No history items found for vacantId:", vacantId);
          }
          this.historyModal = true;
          this.selectedVacant = vacantId; // Set selectedVacant only if history is found? Or always? Assuming always for context.
        } else {
          console.warn("Could not find stage data or history list for vacantId:", vacantId, stageData);
          this.toastr.warning(this.translateService.instant("No approval history found for this vacancy."), undefined, {
            progressBar: true, positionClass: 'toast-top-right',
          });
        }
      } else {
        // Consider if throwing an error is needed or just logging/doing nothing
        console.warn('Vacant ID is null/undefined, cannot show history.');
      }
    } catch (e: any) {
      console.error("Error opening approval history modal:", e);
      this.toastr.error(e.message || this.translateService.instant("Failed to open approval history"), undefined, {
        progressBar: true, positionClass: 'toast-top-right',
      });
    }
  }

  approveApplicantModal(vacantId: number | null | undefined): void {
    try {
      if (vacantId != null){
        this.selectedVacant = vacantId; // Set selected vacant ID
        this.approveForm.reset(); // Reset form when opening modal
        this.approveModal= true;
      } else {
        console.warn('Vacant ID is null/undefined, cannot open approval modal.');
      }
    } catch (e: any) {
      console.error("Error opening approve modal:", e);
      this.toastr.error(e.message || this.translateService.instant("Failed to open approval modal"), undefined, {
        progressBar: true, positionClass: 'toast-top-right',
      });
    }
  }

  approveApplicantForVacant(): void {
    // ... (logic seems okay, added check for stageData before accessing currentStageId) ...
    if (!this.approveForm.valid) {
      this.toastr.error("Please select an outcome.", undefined, {
        progressBar: true, positionClass: 'toast-bottom-right',
      });
      this.approveForm.markAllAsTouched();
      return;
    }
    // Ensure IDs are valid numbers
    const selectedVacantId = this.selectedVacant;
    const applicantId = this.applicantData?.id;
    const userId = this.user?.userId;

    if (!selectedVacantId || selectedVacantId <= 0) {
      this.toastr.error("No vacancy selected or invalid Vacancy ID.", undefined, { progressBar: true, positionClass: 'toast-bottom-right' });
      return;
    }
    if (!applicantId || applicantId <= 0) {
      this.toastr.error("Applicant data is missing or invalid Applicant ID.", undefined, { progressBar: true, positionClass: 'toast-bottom-right' });
      return;
    }
    if (!userId || userId <= 0) {
      this.toastr.error("User information is missing or invalid User ID.", undefined, { progressBar: true, positionClass: 'toast-bottom-right' });
      return;
    }

    const stageData = this.findObjectByVacantId(this.vacantTableData, selectedVacantId);
    // Check nested properties carefully
    const currentStageId = stageData?.stageAndHistories?.recruitmentApplicantJobVacantStage?.stage?.id;

    if (!currentStageId || currentStageId <= 0) {
      this.toastr.error("Could not determine the current approval stage ID for this vacancy.", undefined, { progressBar: true, positionClass: 'toast-bottom-right' });
      return;
    }

    const formValues = {
      vacant: selectedVacantId,
      applicant: applicantId,
      approver: userId,
      stage: currentStageId,
      outcome: this.approveForm.value.outcome,
      comment: this.approveForm.value.comment || null
    };

    console.log("Submitting Approval Data:", formValues);

    const approvalSub = this.recruitmentApprovalStageService.createRecruitmentApprovalStageHistory(formValues)
      .pipe(takeUntil(this.destroy$)) // Use takeUntil or manage manually
      .subscribe({
        next: (approvalHistory) => {
          if (approvalHistory) {
            this.toastr.success(this.translateService.instant(`Applicant ${this.applicantData?.firstname} ${this.applicantData?.lastname} has been ${formValues.outcome.toLowerCase()}.`), undefined, {
              progressBar: true, positionClass: 'toast-top-right',
            });
            this.closeModal();
            this.approveForm.reset();
            this.loadVacancyData(); // Reload to show updated stage/history
          } else {
            this.toastr.warning("Approval submitted, but received unexpected response.", undefined, { progressBar: true });
            this.closeModal();
            this.loadVacancyData();
          }
        },
        error: (err: HttpErrorResponse) => { // Type the error
          console.error("Error submitting approval:", err);
          // Access nested error message safely
          const message = err.error?.message || err.message || this.translateService.instant("Failed to submit approval.");
          this.toastr.error(message, undefined, {
            progressBar: true, positionClass: 'toast-bottom-right',
          });
        }
      });
    // this.subscriptions.add(approvalSub); // Add if not using takeUntil
  }

  downloadResume(): void {
    // ... (logic seems okay, added check for unsafeUrl being string) ...
    if (this.pdfUrl && typeof this.pdfUrl === 'object' && 'changingThisBreaksApplicationSecurity' in this.pdfUrl) {
      const unsafeUrl = this.pdfUrl.changingThisBreaksApplicationSecurity;
      if (typeof unsafeUrl === 'string' && unsafeUrl) {
        // Try opening in new tab - browser *might* download if Content-Disposition is set by server
        window.open(unsafeUrl, '_blank');
        this.toastr.info("Attempting to open/download resume...");
      } else {
        console.warn("Cannot extract URL from SafeResourceUrl for download.");
        this.toastr.warning("Could not determine download link.");
      }
    } else {
      console.warn("No resume URL available to download.");
      this.toastr.warning("No resume available to download.");
    }
  }

  getFilenameFromPath(path: string | undefined): string {
    if (!path) return '';
    return path.split(/[\\/]/).pop() || '';
  }

  closeModal(): void {
    this.historyModal = false;
    this.approveModal = false;
    this.selectedVacant = 0; // Reset selected vacant ID
  }

  findObjectByVacantId(data: any[], vacantId: number): any | null {
    // ... (logic seems okay) ...
    if (!Array.isArray(data)) {
      console.error("Input data for findObjectByVacantId must be an array.");
      return null;
    }
    return data.find(obj => obj && obj.id === vacantId) || null;
  }

  isFinalStage(vacant: any): boolean {
    // ... (logic seems okay, careful nested checks) ...
    return !!(
      vacant &&
      this.finalStage &&
      vacant.stageAndHistories?.recruitmentApplicantJobVacantStage?.stage?.id &&
      vacant.stageAndHistories.recruitmentApplicantJobVacantStage.stage.id === this.finalStage.id
    );
  }

  // --- Interview Form Logic ---

  onSubmitInterview(): void {
    // ... (error handling logic seems okay) ...
    if (this.interviewForm.valid) {
      const formValue = this.interviewForm.getRawValue();
      console.log('Submitting Interview Data:', formValue);

      const submitSubscription = this.recruitmentInterviewService.createRecruitmentApplicantInterview(formValue)
        .subscribe({
          next: (review) => {
            console.log('Interview Submission Success:', review);
            if (review && typeof review === 'object') {
              this.toastr.success(this.translateService.instant("Interview feedback submitted successfully!"), undefined, {
                progressBar: true, positionClass: 'toast-top-right',
              });
              this.interviewForm.reset();

              // Re-patch required disabled fields after reset
              if (this.user?.userId) {
                this.interviewForm.patchValue({ employee: this.user.userId });
              }
              if (this.applicantData?.id) {
                this.interviewForm.patchValue({ applicant: this.applicantData.id });
              }
              // Re-patch selected vacancy if it was selected
              if (this.selectedVacantForAction) {
                this.interviewForm.patchValue({ selectedVacancyId: this.selectedVacantForAction });
              } else {
                // If no vacancy was selected previously, clear the vacancy dropdown explicitly if needed
                this.interviewForm.patchValue({ selectedVacancyId: null });
              }
              // The priority will recalculate automatically via subscribeToScoreChanges if scores are reset to null

              // IMPORTANT: Trigger reload of reviews for the current vacancy
              const currentVacancyId = this.interviewForm.get('selectedVacancyId')?.value;
              if (currentVacancyId) {
                // Force the vacancy selection stream to re-emit by patching the value again
                // This ensures the table and overall ratings update
                this.interviewForm.get('selectedVacancyId')?.patchValue(currentVacancyId);
              } else {
                // If no vacancy is selected after reset, clear the table and ratings
                this.otherReviewsDataSource.data = [];
                this.calculateOverallRatings([]);
              }

            } else {
              console.warn("API returned success status but the response data might be empty or invalid:", review);
              this.toastr.warning(this.translateService.instant("Feedback submitted, but response was unexpected."), undefined, {
                progressBar: true, positionClass: 'toast-top-right',
              });
            }
          },
          error: (errorResponse: HttpErrorResponse) => {
            console.error('Interview Submission Error:', errorResponse);
            let userMessage = this.translateService.instant('An unexpected error occurred while submitting the interview.');
            if (errorResponse.error && typeof errorResponse.error === 'object' && errorResponse.error.message && typeof errorResponse.error.message === 'string') {
              userMessage = errorResponse.error.message; // Use specific backend message
            }
            this.toastr.error(userMessage, undefined, {
              progressBar: true, positionClass: 'toast-top-right',
            });
          }
        });

      this.subscriptions.add(submitSubscription);

    } else {
      this.interviewForm.markAllAsTouched();
      this.toastr.error(this.translateService.instant('Please fill in all required interview fields correctly.'), undefined, {
        progressBar: true, positionClass: 'toast-top-right',
      });
    }
  }

  // Helper function for template to get score error messages
  getScoreErrorMessage(controlName: string): string {
    // ... (logic seems okay) ...
    const control = this.interviewForm.get(controlName);
    if (control?.hasError('required')) {
      return 'Score is required';
    }
    if (control?.hasError('min') || control?.hasError('max')) {
      const min = control.errors?.['min']?.min ?? 0; // Use nullish coalescing
      const max = control.errors?.['max']?.max ?? 10;
      return `Score must be between ${min} and ${max}`;
    }
    return '';
  }

  // Helper for required fields
  getRequiredErrorMessage(controlName: string): string {
    // ... (logic seems okay) ...
    const control = this.interviewForm.get(controlName);
    return control?.hasError('required') ? 'This field is required' : '';
  }

  /* // This method seems unused, comment out or remove if not needed
  loadOtherReviews(): void {
      // Example: this.interviewService.getReviewsForApplicant(this.applicantData.id).subscribe(...)
      const reviews: ApplicantInterviewInterface[] = [
      // Replace with actual data fetched from your service
      // { id: 101, reviewer: { id: 1, name: 'Alice Wonderland' }, personality_score: 8, appearance_score: 7, confidence_score: 9, notes: 'Very enthusiastic, good potential.', priority: Priority.HIGHEST, reviewDate: new Date(2023, 10, 15) },
      // { id: 102, reviewer: { id: 2, name: 'Bob The Builder' }, personality_score: 6, appearance_score: 8, confidence_score: 7, notes: 'Slightly reserved but technically sound.', priority: Priority.INTERMEDIATE, reviewDate: new Date(2023, 10, 16) },
      ];

      console.log("loading reviews..")
      this.otherReviewsDataSource.data = reviews;
  }
  */

  // Subscribe to score changes using combineLatest to calculate priority FOR THE FORM
  subscribeToScoreChanges(): void {
    // ... (logic seems okay, using takeUntil) ...
    const personalityScore$ = this.interviewForm.get('personalityScore')?.valueChanges.pipe(startWith(this.interviewForm.get('personalityScore')?.value));
    const appearanceScore$ = this.interviewForm.get('appearanceScore')?.valueChanges.pipe(startWith(this.interviewForm.get('appearanceScore')?.value));
    const confidenceScore$ = this.interviewForm.get('confidenceScore')?.valueChanges.pipe(startWith(this.interviewForm.get('confidenceScore')?.value));
    const knowledgeScore$ = this.interviewForm.get('knowledgeScore')?.valueChanges.pipe(startWith(this.interviewForm.get('knowledgeScore')?.value));

    // Type assertion might be needed if strict typing causes issues, but often works without
    // as AbstractControl<number | null>['valueChanges'];

    if (!personalityScore$ || !appearanceScore$ || !confidenceScore$ || !knowledgeScore$) {
      console.error("Could not get valueChanges observables for score controls.");
      return;
    }

    // No need to manually manage this subscription due to takeUntil
    combineLatest([personalityScore$, appearanceScore$, confidenceScore$, knowledgeScore$])
      .pipe(
        takeUntil(this.destroy$),
        map(([personality, appearance, confidence, knowledge]) => {
          const pNum = (typeof personality === 'number' && !isNaN(personality)) ? personality : null;
          const aNum = (typeof appearance === 'number' && !isNaN(appearance)) ? appearance : null;
          const cNum = (typeof confidence === 'number' && !isNaN(confidence)) ? confidence : null;
          const kNum = (typeof knowledge === 'number' && !isNaN(knowledge)) ? knowledge : null;
          return this.calculatePriority(pNum, aNum, cNum, kNum); // Returns the string name ("HIGHEST", etc.) or null
        })
      )
      .subscribe(calculatedPriorityName => {
        // Patch the form control with the calculated string name
        this.interviewForm.get('priority')?.patchValue(calculatedPriorityName, { emitEvent: false });
      });
  }

  // Calculate priority based on average score - Returns string name or null
  calculatePriority(personality: number | null, appearance: number | null, confidence: number | null, knowledge: number | null): string | null {
    // ... (logic seems okay) ...
    const scores = [personality, appearance, confidence, knowledge];
    if (scores.some(score => score === null || score < 0 || score > 10)) {
      // console.log("Calculation skipped: One or more scores are null/invalid/out of range.");
      return null;
    }

    // Type assertion needed because TS knows they might be null from the check above, but we've filtered them
    const average = (personality! + appearance! + confidence! + knowledge!) / 4;

    // console.log("Average Score for Priority Calc: " + average);

    if (average >= 8) {
      return this.getPriorityName(Priority.HIGHEST);
    } else if (average >= 5) {
      return this.getPriorityName(Priority.INTERMEDIATE);
    } else {
      return this.getPriorityName(Priority.LOWEST);
    }
  }

  // Converts Priority Enum to its string name
  getPriorityName(priorityValue: Priority | string | null | undefined): string { // Accept string too for safety
    if (priorityValue === null || priorityValue === undefined) return "N/A";
    // If it's already the string name, return it
    if (typeof priorityValue === 'string' && ["HIGHEST", "INTERMEDIATE", "LOWEST"].includes(priorityValue)) {
      return priorityValue;
    }
    // Otherwise, assume it's the enum value
    switch (priorityValue) {
      case Priority.HIGHEST: return "HIGHEST";
      case Priority.INTERMEDIATE: return "INTERMEDIATE";
      case Priority.LOWEST: return "LOWEST";
      default: return "Unknown";
    }
  }

  // Subscribe to vacancy selection changes to load reviews and calculate overall ratings
  subscribeToVacancySelection(): void {
    const vacancyControl = this.interviewForm.get('selectedVacancyId');
    const applicantId = this.applicantData?.id;

    if (!applicantId || applicantId <= 0) {
      console.error("Cannot subscribe to vacancy selection: Applicant ID is missing or invalid.");
      this.otherReviewsDataSource.data = [];
      this.calculateOverallRatings([]);
      return;
    }
    if (!vacancyControl) {
      console.error("Cannot subscribe to vacancy selection: Form control 'selectedVacancyId' not found.");
      return;
    }

    this.vacancySelectionSubscription?.unsubscribe();

    this.vacancySelectionSubscription = vacancyControl.valueChanges
      .pipe(
        startWith(vacancyControl.value),
        debounceTime(150),
        switchMap(selectedVacancyId => {
          if (selectedVacancyId === null || selectedVacancyId === undefined || selectedVacancyId <= 0) {
            this.selectedVacantForAction = 0;
            return of([]);
          } else {
            this.selectedVacantForAction = selectedVacancyId;
            console.log(`Fetching reviews for Applicant ID: ${applicantId}, Vacancy ID: ${selectedVacancyId}`);
            return this.recruitmentInterviewService.loadAllRecruitmentApplicantInterviews(applicantId, selectedVacancyId)
              .pipe(
                catchError(error => {
                  console.error(`Error loading interviews for Vacancy ID ${selectedVacancyId}:`, error);
                  this.toastr.error('Failed to load interview feedback for the selected vacancy.');
                  return of([]);
                }),
                map(apiReviews => {
                  if (!apiReviews || !Array.isArray(apiReviews)) {
                    console.log(`No reviews returned or invalid format for Vacancy ID ${selectedVacancyId}`);
                    return [];
                  }
                  console.log(`Received ${apiReviews.length} reviews from API for Vacancy ID ${selectedVacancyId}`);

                  return apiReviews.map(review => {
                    const reviewerName = (review.employee?.firstname || review.employee?.lastname)
                      ? `${review.employee?.firstname || ''} ${review.employee?.lastname || ''}`.trim()
                      : 'Unknown Reviewer';

                    // *** CRITICAL FIX: Convert API priority to Priority Enum ***
                    let priorityEnum: Priority | null = null; // Default to null
                    const apiPriority = review.priority; // Get value from API review

                    if (apiPriority !== null && apiPriority !== undefined) {
                      // Safely convert to uppercase string for comparison
                      // String() handles numbers and strings gracefully
                      const apiPriorityString = String(apiPriority).toUpperCase();

                      if (apiPriorityString === 'HIGHEST') {
                        priorityEnum = Priority.HIGHEST;
                      } else if (apiPriorityString === 'INTERMEDIATE') {
                        priorityEnum = Priority.INTERMEDIATE;
                      } else if (apiPriorityString === 'LOWEST') {
                        priorityEnum = Priority.LOWEST;
                        // Add a check in case the API *only* sent the number and it wasn't caught above
                      } else if (typeof apiPriority === 'number' && Priority[apiPriority] !== undefined) {
                        priorityEnum = apiPriority as Priority;
                      }
                    }
                    // --- End Enum Conversion ---

                    // Construct the object matching ApplicantInterviewInterface
                    // Type assertion IS NEEDED here because TS can't guarantee the manually
                    // constructed object perfectly matches without explicit conversion.
                    return {
                      id: review.id,
                      reviewer: { // Add reviewer object if needed for display
                        name: reviewerName,
                        id: review.employee?.id
                      },
                      employee: review.employee, // Keep original API data
                      applicant: review.applicant, // Assuming API provides this structure
                      vacant: review.vacant,       // Assuming API provides this structure

                      personalityScore: review.personalityScore,
                      appearanceScore: review.appearanceScore,
                      confidenceScore: review.confidenceScore,
                      knowledgeScore: review.knowledgeScore,
                      notes: review.notes,

                      // *** Assign the determined ENUM value (or null) ***
                      priority: priorityEnum,

                      // BaseInterface properties (assuming they come from API review)
                      createdDate: review.createdDate, // Or parse if string
                      lastModifiedDate: review.lastModifiedDate, // Or parse if string
                      createdBy: review.createdBy,
                      lastModifiedBy: review.lastModifiedBy,
                      active: review.active ?? true, // Default active to true if missing

                    } as ApplicantInterviewInterface; // Tell TS to trust this structure
                  }); // End apiReviews.map
                }) // End inner map
              ); // End inner pipe
          } // End else
        }), // End switchMap
        takeUntil(this.destroy$)
      ) // End outer pipe
      .subscribe({
        next: transformedReviews => {
          console.log(`Updating table dataSource with ${transformedReviews.length} reviews.`);
          this.otherReviewsDataSource.data = transformedReviews;
          this.calculateOverallRatings(transformedReviews); // Still calculate ratings
        },
        error: error => {
          console.error("Unexpected error in vacancy selection stream:", error);
          this.otherReviewsDataSource.data = [];
          this.calculateOverallRatings([]);
          this.toastr.error('An unexpected error occurred while updating reviews.');
        }
      }); // End subscribe

  }

  // Calculate OVERALL ratings based on loaded reviews for the BIOGRAPHY section
  private calculateOverallRatings(reviews: ApplicantInterviewInterface[]): void {
    // ... (logic seems okay, using knowledgeScore) ...
    this.overallRatings = { personality: null, appearance: null, confidence: null, knowledge: null, count: 0 };

    if (!reviews || reviews.length === 0) {
      console.log("No reviews to calculate overall ratings from.");
      return;
    }

    let personalitySum = 0, appearanceSum = 0, confidenceSum = 0, knowledgeSum = 0;
    let validReviewCount = 0;

    reviews.forEach(review => {
      let reviewHasValidScore = false;
      const scores = [review.personalityScore, review.appearanceScore, review.confidenceScore, review.knowledgeScore];

      // Check if at least one score is a valid number
      if (scores.some(s => typeof s === 'number' && !isNaN(s))) {
        // Only add valid scores to the sum
        if (typeof review.personalityScore === 'number' && !isNaN(review.personalityScore)) personalitySum += review.personalityScore;
        if (typeof review.appearanceScore === 'number' && !isNaN(review.appearanceScore)) appearanceSum += review.appearanceScore;
        if (typeof review.confidenceScore === 'number' && !isNaN(review.confidenceScore)) confidenceSum += review.confidenceScore;
        if (typeof review.knowledgeScore === 'number' && !isNaN(review.knowledgeScore)) knowledgeSum += review.knowledgeScore;
        reviewHasValidScore = true;
      }

      if (reviewHasValidScore) {
        validReviewCount++;
      }
    });

    this.overallRatings.count = validReviewCount;

    if (validReviewCount > 0) {
      this.overallRatings.personality = personalitySum / validReviewCount;
      this.overallRatings.appearance = appearanceSum / validReviewCount;
      this.overallRatings.confidence = confidenceSum / validReviewCount;
      this.overallRatings.knowledge = knowledgeSum / validReviewCount;
      console.log("Calculated Overall Ratings:", this.overallRatings);
    } else {
      console.log("No valid reviews found to calculate overall averages.");
    }
  }

  // Helper to get stars for OVERALL ratings display
  getStarsArray(score: number | null): string[] {
    // ... (logic seems okay) ...
    const stars: string[] = [];
    if (score === null || isNaN(score)) {
      return Array(5).fill('star_border');
    }
    const normalizedScore = Math.max(0, Math.min(5, score / 2));
    const fullStars = Math.floor(normalizedScore);
    const hasHalfStar = (normalizedScore - fullStars) >= 0.4; // Use 0.4 or 0.5 threshold

    for (let i = 0; i < fullStars; i++) stars.push('star');
    if (hasHalfStar && stars.length < 5) stars.push('star_half');
    while (stars.length < 5) stars.push('star_border');
    return stars;
  }

  recruitApplicant(){
    this.recruitmentApprovalStageService.recruitApplicant(this.applicantData?.id, this.selectedVacantForAction).subscribe({
      next: (jobCategory) => {
        if(jobCategory) {
          this.toastr.success(this.translateService.instant("Applicant successfully added to employee database"), undefined,{
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
      },
      error: (error: HttpErrorResponse) => {
        let errorMessage = this.translateService.instant(error.error.message);
        // console.log(error.error)
        // if(error.error && error.error.message) {
        //   errorMessage +=  `. ${error.error.message}`;
        // }
        this.toastr.error(errorMessage, undefined,{
          progressBar: true,
          positionClass: 'toast-bottom-right',
        });
      }
    })
  }

  protected readonly String = String;
}
