import { NavItem } from "../../../core/layout/sidenav/nav-item/nav-item";

export const payrollManagementMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'dashboard', // More specific than 'home'
    route: '/human-resource/payroll',
  },
  {
    displayName:"Payroll Management",
    iconName: 'receipt_long', // Represents payslips and payroll records
    route:"/human-resource/payroll/payroll-management",
  },
  {
    navCap: 'Payroll Rules/Templates',
  },
  {
    displayName: 'Payroll Components',
    iconName: 'assignment',
    route: '/human-resource/payroll/payroll-component',
  },
  {
    displayName: 'Payroll Pay Rates',
    iconName: 'payments', // The standard icon for money and rates
    route: '/human-resource/payroll/payroll-pay-rate'
  },
  {
    displayName: 'Payroll Items',
    iconName: 'description',
    route: '/human-resource/payroll/payroll-pay-item',
  },
  {
    navCap: 'Settings',
  },
  // {
  //   displayName: 'Contributions',
  //   iconName: 'add_card', // Represents adding funds (e.g., to a pension)
  //   route: '/human-resource/payroll/payroll-contribution-management',
    // children: [
      // {
      //   displayName:"Contribution Types",
      //   // Child items use 'ti-direction' from your global styles
      //   route:"/human-resource/payroll/payroll-contribution-types", // Corrected route
      // },
      // {
      //   displayName:"Contribution Management",
      //   // Child items use 'ti-direction' from your global styles
      //   route:"/human-resource/payroll/payroll-contribution-management",
      // },
    // ]
  // },
  // {
  //   displayName: 'Deductions',
  //   iconName: 'remove_circle_outline', // A clear "minus" symbol
  //   route: '/human-resource/payroll/payroll-deduction-management',
    // children: [
    //   {
    //     displayName:"Deductions Types",
    //     // Child items use 'ti-direction' from your global styles
    //     route:"/human-resource/payroll/payroll-deduction-types",
    //   },
    //   {
    //     displayName:"Deductions Management",
    //     // Child items use 'ti-direction' from your global styles
    //     route:"c", // Corrected route
    //   },
    // ]
  // },
  {
    displayName: 'Payroll Pay Periods',
    iconName: 'calendar_month', // A calendar, perfect for time periods
    route: '/human-resource/payroll/payroll-pay-periods'
  },
  {
    displayName: 'Payroll Pay Grades',
    iconName: 'grading', //
    route: '/human-resource/payroll/payroll-pay-grades'
  },
  {
    displayName: 'Payroll Tax Brackets',
    iconName: 'percent', // The universal symbol for taxes and percentages
    route: '/human-resource/payroll/payroll-pay-tax'
  },
  {
    displayName: 'Payroll Time Off',
    iconName: 'event_busy', // Represents approved time away from work
    route: '',
    children: [
      {
        displayName:"Time Off Types",
        // Child items use 'ti-direction' from your global styles
        route:"/human-resource/payroll/payroll-time-off-types", // Corrected route
      },
      {
        displayName:"Time Off Management",
        // Child items use 'ti-direction' from your global styles
        route:"/human-resource/payroll/payroll-time-off-management",
      },
    ]
  },
  {
    navCap: 'Return HR Dashboard',
  },
  {
    displayName: 'Return',
    iconName: 'arrow_back', // The standard "back" navigation icon
    route: '/human-resource',
  },
];
