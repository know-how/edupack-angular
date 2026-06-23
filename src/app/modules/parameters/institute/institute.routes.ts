import { Routes } from "@angular/router";
import { InstituteProfileComponent } from "./components/institute-profile/institute-profile.component";
import { LegalEntitiesComponent } from "./components/legal-entities/legal-entities.component";
import { AccreditationsComponent } from "./components/accreditations/accreditations.component";
import { InstituteValuesComponent } from "./components/institute-values/institute-values.component";
import { InstituteComponent } from "./institute.component";

export const instituteRoutes: Routes = [
    {
        path: '',
        component: InstituteComponent,
        children: [
            {
                path: '',
                redirectTo: 'profile',
                pathMatch: 'full'
            },
            {
                path: 'profile',
                component: InstituteProfileComponent
            },
            {
                path: 'legal-entities',
                component: LegalEntitiesComponent
            },
            {
                path: 'accreditations',
                component: AccreditationsComponent
            },
            {
                path: 'values',
                component: InstituteValuesComponent
            }
        ]
    }
];
