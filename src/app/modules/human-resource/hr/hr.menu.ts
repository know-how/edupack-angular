import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const hrMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // The standard icon for an overview/dashboard
    route: '/human-resource/hr',
    componentLoader: () => import('./hr.component').then(m => m.HrComponent)
  },
  {
    displayName: 'Employee Database',
    iconName: 'groups', // Represents a collection of people/employees
    route: '/human-resource/hr/employee-management',
    componentLoader: () => import('./employee-database/employee-database.component').then(m => m.EmployeeDatabaseComponent)
  },
  {
    displayName: 'Onboarding',
    iconName: 'rocket_launch',
    route: '/human-resource/hr/onboarding',
    componentLoader: () => import('./onboarding/onboarding.component').then(m => m.OnboardingComponent)
  },

  // --- NEW: Added a navCap to logically group organizational settings ---
  {
    navCap: 'Organization Setup',
  },
  {
    displayName: 'Grades',
    iconName: 'grade', // A star, perfect for representing levels or grades
    route: '/human-resource/hr/grade-management',
    componentLoader: () => import('./grade/grade.component').then(m => m.GradeComponent)
  },
  {
    displayName: 'Designations',
    iconName: 'badge', // Represents an official title or role
    route: '/human-resource/hr/designation-management',
    componentLoader: () => import('./designation/designation.component').then(m => m.DesignationComponent)
  },
  {
    displayName: 'Organisation Structure',
    iconName: 'account_tree', // Parent-child hierarchy of departments, sub departments and sections
    route: '/human-resource/hr/organisation-structure',
    componentLoader: () => import('./organisation-structure/organisation-structure.component').then(m => m.OrganisationStructureComponent)
  },
];
