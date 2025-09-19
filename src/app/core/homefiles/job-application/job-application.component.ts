import {Component, OnInit} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatSidenavContainer} from "@angular/material/sidenav";
import {NgIf} from "@angular/common";
import {FormGroup, ReactiveFormsModule} from "@angular/forms";

@Component({
    selector: 'app-job-application',
    imports: [
        MatButton,
        MatCard,
        MatCardContent,
        MatCheckbox,
        MatFormField,
        MatInput,
        MatLabel,
        MatSidenavContainer,
        NgIf,
        ReactiveFormsModule,
        MatCardHeader,
        MatCardTitle,
        MatCardFooter
    ],
    templateUrl: './job-application.component.html',
    styleUrl: './job-application.component.scss'
})
export class JobApplicationComponent implements OnInit{
  modalOpen: boolean = false;

  jobApplicationForm!: FormGroup
  ngOnInit(): void {
  }

  createJobApplication(){}

  closeModal(){
    this.modalOpen = false;
  }
}
