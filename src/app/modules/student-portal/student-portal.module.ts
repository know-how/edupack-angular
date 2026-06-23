import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentPortalRoutingModule } from './student-portal.routing';
import { StudentPortalComponent } from './student-portal.component';


@NgModule({
    imports: [
        CommonModule,
        StudentPortalRoutingModule,
        StudentPortalComponent
    ]
})
export class StudentPortalModule { }
