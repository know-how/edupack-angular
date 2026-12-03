import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const instituteMenu: NavItem[] = [
    {
        navCap: 'Home',
    },
    {
        displayName: 'Institute Profile',
        iconName: 'domain', // Represents the main entity/HQ
        route: '/parameters/institute/profile',
        componentLoader: () => import('./components/institute-profile/institute-profile.component').then(m => m.InstituteProfileComponent)
    },
    {
        displayName: 'Legal Entities',
        iconName: 'gavel', // Represents legal structure/compliance
        route: '/parameters/institute/legal-entities',
        componentLoader: () => import('./components/legal-entities/legal-entities.component').then(m => m.LegalEntitiesComponent)
    },
    {
        displayName: 'Accreditations',
        iconName: 'verified', // Represents certifications and approvals
        route: '/parameters/institute/accreditations',
        componentLoader: () => import('./components/accreditations/accreditations.component').then(m => m.AccreditationsComponent)
    },
    {
        displayName: 'Values',
        iconName: 'star',
        route: '/parameters/institute/values',
        componentLoader: () => import('./components/institute-values/institute-values.component').then(m => m.InstituteValuesComponent)
    },
]