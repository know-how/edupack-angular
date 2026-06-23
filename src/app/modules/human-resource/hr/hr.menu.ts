import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";
import { HrComponent } from "./hr.component";
import { EmployeeDatabaseComponent } from "./employee-database/employee-database.component";
import { GradeComponent } from "./grade/grade.component";
import { DesignationComponent } from "./designation/designation.component";
import { DepartmentComponent } from "./department/department.component";
import { SubDepartmentComponent } from "./sub-department/sub-department.component";
import { SectionComponent } from "./section/section.component";

export const hrMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // The standard icon for an overview/dashboard
    route: '/human-resource/hr',
    component: HrComponent
  },
  {
    displayName: 'Employee Database',
    iconName: 'groups', // Represents a collection of people/employees
    route: '/human-resource/hr/employee-management',
    component: EmployeeDatabaseComponent
  },

  // --- NEW: Added a navCap to logically group organizational settings ---
  {
    navCap: 'Organization Setup',
  },
  {
    displayName: 'Grades',
    iconName: 'grade', // A star, perfect for representing levels or grades
    route: '/human-resource/hr/grade-management',
    component: GradeComponent
  },
  {
    displayName: 'Designations',
    iconName: 'badge', // Represents an official title or role
    route: '/human-resource/hr/designation-management',
    component: DesignationComponent
  },
  {
    displayName: 'Departments',
    iconName: 'corporate_fare', // The standard icon for a building/department
    route: '/human-resource/hr/department-management',
    component: DepartmentComponent
  },
  {
    displayName: 'Sub Departments',
    iconName: 'account_tree', // Perfectly illustrates a parent-child hierarchy
    route: '/human-resource/hr/sub-department-management',
    component: SubDepartmentComponent
  },
  {
    displayName: 'Sections',
    iconName: 'splitscreen', // Represents a division or section of a larger group
    route: '/human-resource/hr/section-management',
    component: SectionComponent
  },
];
