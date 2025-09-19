import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const hrMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // The standard icon for an overview/dashboard
    route: '/human-resource/hr',
  },
  {
    displayName: 'Employee Database',
    iconName: 'groups', // Represents a collection of people/employees
    route: '/human-resource/hr/employee-management',
  },

  // --- NEW: Added a navCap to logically group organizational settings ---
  {
    navCap: 'Organization Setup',
  },
  {
    displayName: 'Grades',
    iconName: 'grade', // A star, perfect for representing levels or grades
    route: '/human-resource/hr/grade-management',
  },
  {
    displayName: 'Designations',
    iconName: 'badge', // Represents an official title or role
    route: '/human-resource/hr/designation-management',
  },
  {
    displayName: 'Departments',
    iconName: 'corporate_fare', // The standard icon for a building/department
    route: '/human-resource/hr/department-management',
  },
  {
    displayName: 'Sub Departments',
    iconName: 'account_tree', // Perfectly illustrates a parent-child hierarchy
    route: '/human-resource/hr/sub-department-management',
  },
  {
    displayName: 'Sections',
    iconName: 'splitscreen', // Represents a division or section of a larger group
    route: '/human-resource/hr/section-management',
  },
  {
    navCap: 'Navigate Back',
  },
  {
    displayName: 'Return to HR', // More descriptive text
    iconName: 'arrow_back', // The standard "back" icon
    route: '/human-resource',
  },
];
