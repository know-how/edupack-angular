import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const payrollManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard',
    route: '/human-resource/payroll',
    componentLoader: () => import('./payroll-dashboard.component').then(m => m.PayrollDashboardComponent)
  },
  {
    displayName: 'Payroll Management',
    iconName: 'receipt_long',
    route: '/human-resource/payroll/payroll-management',
    componentLoader: () => import('./payroll-pages').then(m => m.PayrollManagementPageComponent)
  },
  {
    navCap: 'Payroll Rules/Templates',
  },
  {
    displayName: 'Payroll Components',
    iconName: 'assignment',
    route: '/human-resource/payroll/payroll-component',
    componentLoader: () => import('./payroll-pages').then(m => m.PayrollComponentsPageComponent)
  },
  {
    displayName: 'Payroll Pay Rates',
    iconName: 'payments',
    route: '/human-resource/payroll/payroll-pay-rate',
    componentLoader: () => import('./payroll-pages').then(m => m.PayrollRatesPageComponent)
  },
  {
    displayName: 'Payroll Items',
    iconName: 'description',
    route: '/human-resource/payroll/payroll-pay-item',
    componentLoader: () => import('./payroll-pages').then(m => m.PayrollItemsPageComponent)
  },
  {
    navCap: 'Settings',
  },
  {
    displayName: 'Payroll Pay Periods',
    iconName: 'calendar_month',
    route: '/human-resource/payroll/payroll-pay-periods',
    componentLoader: () => import('./payroll-pages').then(m => m.PayrollPeriodsPageComponent)
  },
  {
    displayName: 'Payroll Pay Grades',
    iconName: 'grading',
    route: '/human-resource/payroll/payroll-pay-grades',
    componentLoader: () => import('./payroll-pages').then(m => m.PayrollGradesPageComponent)
  },
  {
    displayName: 'Payroll Tax Brackets',
    iconName: 'percent',
    route: '/human-resource/payroll/payroll-pay-tax',
    componentLoader: () => import('./payroll-pages').then(m => m.PayrollTaxPageComponent)
  },
  {
    displayName: 'Payroll Time Off',
    iconName: 'event_busy',
    route: '',
    children: [
      {
        displayName: 'Time Off Types',
        route: '/human-resource/payroll/payroll-time-off-types',
        componentLoader: () => import('./payroll-pages').then(m => m.PayrollTimeOffTypesPageComponent)
      },
      {
        displayName: 'Time Off Management',
        route: '/human-resource/payroll/payroll-time-off-management',
        componentLoader: () => import('./payroll-pages').then(m => m.PayrollTimeOffPageComponent)
      },
    ]
  },
];
