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
    displayName: 'Departments',
    iconName: 'corporate_fare', // The standard icon for a building/department
    route: '/human-resource/hr/department-management',
    componentLoader: () => import('./department/department.component').then(m => m.DepartmentComponent)
  },
  {
    displayName: 'Sub Departments',
    iconName: 'account_tree', // Perfectly illustrates a parent-child hierarchy
    route: '/human-resource/hr/sub-department-management',
    componentLoader: () => import('./sub-department/sub-department.component').then(m => m.SubDepartmentComponent)
  },
  {
    displayName: 'Sections',
    iconName: 'splitscreen', // Represents a division or section of a larger group
    route: '/human-resource/hr/section-management',
    componentLoader: () => import('./section/section.component').then(m => m.SectionComponent)
  },
];
