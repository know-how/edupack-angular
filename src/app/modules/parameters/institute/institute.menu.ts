import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { InstituteProfileComponent } from "./components/institute-profile/institute-profile.component";
import { LegalEntitiesComponent } from "./components/legal-entities/legal-entities.component";
import { AccreditationsComponent } from "./components/accreditations/accreditations.component";
import { InstituteValuesComponent } from "./components/institute-values/institute-values.component";

export const instituteMenu: NavItem[] = [
    {
        navCap: 'Home',
    },
    {
        displayName: 'Institute Profile',
        iconName: 'domain', // Represents the main entity/HQ
        route: '/parameters/institute/profile',
        component: InstituteProfileComponent
    },
    {
        displayName: 'Legal Entities',
        iconName: 'gavel', // Represents legal structure/compliance
        route: '/parameters/institute/legal-entities',
        component: LegalEntitiesComponent
    },
    {
        displayName: 'Accreditations',
        iconName: 'verified', // Represents certifications and approvals
        route: '/parameters/institute/accreditations',
        component: AccreditationsComponent
    },
    {
        displayName: 'Values',
        iconName: 'star',
        route: '/parameters/institute/values',
        component: InstituteValuesComponent
    },
]