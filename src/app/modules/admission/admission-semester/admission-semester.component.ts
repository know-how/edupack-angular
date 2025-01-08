import {Component, OnInit} from '@angular/core';
import {AdmissionService} from '../service/admission.service';
import {SemesterInterface} from '../interfaces/SemesterInterface';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgForOf, NgIf} from '@angular/common';

@Component({
  selector: 'app-admission-semester',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgIf,
    NgForOf
  ],
  templateUrl: './admission-semester.component.html',
  styleUrl: './admission-semester.component.scss'
})
export class AdmissionSemesterComponent implements OnInit{

  semesters: SemesterInterface[] = [];
    constructor(private admissionService: AdmissionService) {
    }

   newSemester  = new FormGroup({
    name: new FormControl('', Validators.required),
    description : new FormControl('', Validators.required),
  });

    ngOnInit(){
      this.getSemesters();
    }

    getSemesters(){
      this.admissionService.getSemesters().subscribe(data =>{
          this.semesters = data;
        console.log(data)
      });
    }

    createSemester(){
      console.log(this.newSemester);
      if(this.newSemester.valid){
        this.admissionService.createSemester(this.newSemester.value)
      }else {
        console.log("error");
      }
    }
}
