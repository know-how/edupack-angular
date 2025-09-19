import {Component, inject, OnInit} from '@angular/core';
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatSidenavContainer} from "@angular/material/sidenav";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray, FormControl} from "@angular/forms";
import {MatActionList} from "@angular/material/list";
import {map} from "rxjs";
import {VacancyService} from "../services/vacancy/vacancy.service";
import {TableDataItemInterface} from "../../../utilities";
import {NgForOf, NgIf} from "@angular/common";
import {JobVacantInterface} from "../../../modules/human-resource/recruitment/interfaces";
import {
  FiltableSelectInputComponent
} from "../../../utilities/components/filtable-select-input/filtable-select-input.component";
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from "@angular/material/datepicker";
import {MatError, MatFormField, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatOption, MatSelect} from "@angular/material/select";
import {EducationLevel, Gender, MaritalStatus, Title} from "../../../utilities/enums/Enums";
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {MatIcon} from "@angular/material/icon";
import {MatButton, MatIconButton} from "@angular/material/button";
import {ToastrService} from "ngx-toastr";
import {MatDialog} from "@angular/material/dialog";
import {TranslateService} from "@ngx-translate/core";
import {MatCheckbox} from "@angular/material/checkbox";

@Component({
    selector: 'app-job-list',
    imports: [
        MatCard,
        MatCardContent,
        MatCardFooter,
        MatCardHeader,
        MatCardTitle,
        MatSidenavContainer,
        ReactiveFormsModule,
        MatActionList,
        NgForOf,
        FiltableSelectInputComponent,
        MatDatepicker,
        MatDatepickerInput,
        MatDatepickerToggle,
        MatError,
        MatFormField,
        MatInput,
        MatLabel,
        MatSuffix,
        NgIf,
        MatSelect,
        MatOption,
        MatIcon,
        MatIconButton,
        MatButton,
        MatCheckbox,
        MatCheckbox
    ],
    templateUrl: './job-list.component.html',
    styleUrl: './job-list.component.scss'
})
export class JobListComponent implements OnInit {
  private readonly jobVacantService = inject(VacancyService);
  private readonly formBuilder = inject(FormBuilder);

  vacancies: JobVacantInterface[] = [];
  title: any[] = [];
  gender: any[] = [];
  educationLevel: any[] = [];
  maritalStatuses: any[] = [];
  modalOpen: boolean = false;
  selectedVacancyId: any;
  applicantDetailsForm!: FormGroup;
  resumeFile: File | null = null;
  currentChecked: boolean = false;

  constructor(
    private translateService: TranslateService,
    private toastr: ToastrService,
    private dialog: MatDialog
  ) {
    this.applicantDetailsForm = this.formBuilder.group({
      vacant: ['', Validators.required],
      title: ['', Validators.required],
      gender: ['', Validators.required],
      jobType: ['', Validators.required],
      maritalStatus: ['', Validators.required],
      firstname: ['', Validators.required],
      middlename: [''],
      lastname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.required],
      nationalId: ['', Validators.required],
      nationality: ['', Validators.required],
      resume: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      address: ['', Validators.required],
      educations: this.formBuilder.array([]),
      skills: this.formBuilder.array([]),
      experiences: this.formBuilder.array([]),
    });
  }

  ngOnInit(): void {
    this.loadData();
    this.title = Object.values(Title).filter(value => isNaN(Number(value)));

    this.gender = Object.values(Gender).filter(value => isNaN(Number(value)));
    this.educationLevel = Object.values(EducationLevel).filter(value => isNaN(Number(value)));
    this.maritalStatuses = Object.values(MaritalStatus).filter(value => isNaN(Number(value)));

  }

  // getters
  get educations() {
    return this.applicantDetailsForm.get('educations') as FormArray;
  }

  get skills() {
    return this.applicantDetailsForm.get('skills') as FormArray;
  }

  get experiences() {
    return this.applicantDetailsForm.get('experiences') as FormArray;
  }

  loadData() {
    this.jobVacantService.loadAllJobVacancies()
      .pipe(
        map((jobVacancies) => {
          if (jobVacancies) {
            return jobVacancies.map((jobVacant) => ({
              id: jobVacant.id,
              designation: jobVacant.designation,
              category: jobVacant.category,
              subDepartment: jobVacant.subDepartment,
              openingDate: jobVacant.openingDate,
              closingDate: jobVacant.closingDate,
              description: jobVacant.description,
              active: jobVacant.active,
              jobType: jobVacant.jobType
            }));
          } else {
            return [];
          }
        })
      )
      .subscribe((data) => {
        this.vacancies = data;
      });
  }

  applyForJob() {
    const formData = new FormData();
    if (!this.applicantDetailsForm.valid) {
      this.toastr.error(this.translateService.instant("Failed to validate form data"));
      return;
    }

    if(this.resumeFile){
      formData.append('resume', this.resumeFile,this.resumeFile.name);
    }

    console.log(this.applicantDetailsForm)

    // append other from values
    for (const key in this.applicantDetailsForm.value) {
      if (this.applicantDetailsForm.value.hasOwnProperty(key) && key !=="resume") {
        if(key === "dateOfBirth"){
          const date = this.applicantDetailsForm.value[key].toISOString().slice(0,10);
          formData.append(key, date);
        }if(key === "experiences"){
          const newArray = this.applicantDetailsForm.value[key].map((obj:{startDate: Date, endDate: Date, current: boolean}) => {
            const startDate = obj.startDate.toISOString().slice(0,10);
            const endDate = obj.current ? null : obj.endDate?.toISOString().slice(0,10); // Handle endDate when 'current' is true

            return{
              ...obj,
              startDate : startDate,
              endDate : endDate
            }
          })
          formData.append(key, JSON.stringify(newArray));
          console.log(newArray)
        }else {
          formData.append(key, JSON.stringify(this.applicantDetailsForm.value[key]));
        }

      }
    }

    console.log(formData)

    this.jobVacantService.saveApplicantDetails(formData).subscribe({
      next: (applicantDetails) => {
        if (applicantDetails) {
          this.toastr.success(this.translateService.instant("Detailed successfully save"), undefined, {
            progressBar: true,
            positionClass: 'toast-top-right',
          });
        }
      }, error: (error: HttpErrorResponse) => {
        console.error("API error", error);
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
    // this.closeModal();

  }

  openModal(vacancy: any) {
    this.modalOpen = true;
    this.selectedVacancyId = vacancy;
    this.applicantDetailsForm.patchValue({
      vacant: vacancy.id // Set the vacancy ID in the form
    });
  }

  closeModal() {
    this.modalOpen = false;
    this.applicantDetailsForm.reset();
    this.clearFormArray(this.educations);
    this.clearFormArray(this.skills);
    this.clearFormArray(this.experiences);
    this.currentChecked = false; // Reset currentChecked flag
  }

  addEducation() {
    this.educations.push(this.createEducationGroup());
  }

  removeEducation(index: number) {
    this.educations.removeAt(index);
  }

  createEducationGroup(): FormGroup {
    return this.formBuilder.group({
      school: ['', Validators.required],
      level: ['', Validators.required],
    });
  }

  addSkill() {
    this.skills.push(this.createSkillGroup());
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  createSkillGroup(): FormGroup {
    return this.formBuilder.group({
      skill: ['', Validators.required],
      years: ['', Validators.required],
    });
  }

  addExperience() {
    const experienceGroup = this.createExperienceGroup();

    // Check if 'current' checkbox already exists
    if (!this.currentChecked) {
      experienceGroup.addControl('current', new FormControl(false));
    }

    this.experiences.push(experienceGroup);
  }

  removeExperience(index: number) {
    this.experiences.removeAt(index);
  }

  createExperienceGroup(): FormGroup {
    return  this.formBuilder.group({
      company: ['', Validators.required],
      title: ['', Validators.required],
      duties: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      current: [''],
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    this.resumeFile = file;
    this.applicantDetailsForm.patchValue({resume: file});
  }

  clearFormArray(formArray: FormArray) {
    while (formArray.length !== 0) {
      formArray.removeAt(0)
    }
  }

  onCurrentChange(event: any, index: number) {
    const isChecked = event.target.checked;

    if (isChecked) {
      this.currentChecked = true; // Set the flag
      // Disable the 'endDate' for this experience
      this.experiences.controls.forEach((control, i) => {
          if (i !== index) {
            if(control.get('current')){
              control.get('current')?.disable();
            }
          }
        }
      );

    } else {
      this.currentChecked = false;
      this.experiences.controls.forEach((control, i) => {
          if (i !== index) {
            control.get('current')?.enable();
          }
        }
      );
    }

    // Update validation based on 'current' checkbox
    const endDateControl = this.experiences.at(index).get('endDate');
    if (isChecked) {
      endDateControl?.clearValidators();
      endDateControl?.setValue(null); // Optionally clear the value
    } else {
      endDateControl?.setValidators(Validators.required);
    }
    endDateControl?.updateValueAndValidity();
  }
}
