import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { instituteRoutes } from './institute.routes';
import { InstituteComponent } from './institute.component';
import { InstituteProfileComponent } from './components/institute-profile/institute-profile.component';
import { LegalEntitiesComponent } from './components/legal-entities/legal-entities.component';
import { AccreditationsComponent } from './components/accreditations/accreditations.component';
import { InstituteValuesComponent } from './components/institute-values/institute-values.component';


@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(instituteRoutes),
        FormsModule,
        ReactiveFormsModule,
        InstituteComponent,
        InstituteProfileComponent,
        LegalEntitiesComponent,
        AccreditationsComponent,
        InstituteValuesComponent,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule
    ]
})
export class InstituteModule { }
