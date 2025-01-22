import { Component } from '@angular/core';
import {MatCard, MatCardContent, MatCardFooter, MatCardHeader, MatCardTitle} from "@angular/material/card";
import {MatSidenavContainer} from "@angular/material/sidenav";
import {ReactiveFormsModule} from "@angular/forms";
import {MatActionList} from "@angular/material/list";

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [
    MatCard,
    MatCardContent,
    MatCardFooter,
    MatCardHeader,
    MatCardTitle,
    MatSidenavContainer,
    ReactiveFormsModule,
    MatActionList
  ],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.scss'
})
export class JobListComponent {

}
