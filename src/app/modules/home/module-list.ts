import { ModuleList } from "./card-list/ModuleList";

export const moduleList: ModuleList[] = [

  // =======================================================
  // ==                Administration                     ==
  // =======================================================
  {
    displayName: 'Admissions',
    iconName: 'person_add',
    category: 'Administration',
    route: '/admissions',
  },
  {
    displayName: 'Event Management',
    iconName: 'event',
    category: 'Administration',
    route: '/events',
  },
  {
    displayName: 'File Management',
    iconName: 'folder_managed',
    category: 'Administration',
    route: '/file-management',
  },
  {
    displayName: 'Governance Risk and Compliance',
    iconName: 'gavel',
    category: 'Administration',
    route: '/grc',
  },
  {
    displayName: 'Hostel Management',
    iconName: 'night_shelter',
    category: 'Administration',
    route: '/hostel-management',
  },
  {
    displayName: 'Human Resource',
    iconName: 'groups',
    category: 'Administration',
    route: '/human-resource',
  },
  {
    displayName: 'Lecturer Portal',
    iconName: 'school',
    category: 'Administration',
    route: '/lecturers',
  },
  {
    displayName: 'Project Management',
    iconName: 'workspaces',
    category: 'Administration',
    route: '/projects',
  },
  {
    displayName: 'Student Portal',
    iconName: 'person',
    category: 'Administration',
    route: '/students',
  },
  {
    displayName: 'User Manager',
    iconName: 'manage_accounts',
    category: 'Administration',
    route: '/users',
  },

  // =======================================================
  // ==                   Academics                       ==
  // =======================================================
  {
    displayName: 'Curriculum Management',
    iconName: 'history_edu',
    category: 'Academics',
    route: '/curriculum',
  },
  {
    displayName: 'Exam Management',
    iconName: 'quiz',
    category: 'Academics',
    route: '/exams',
  },
  {
    displayName: 'Library Management',
    iconName: 'local_library',
    category: 'Academics',
    route: '/library',
  },

  // =======================================================
  // ==                    Finance                        ==
  // =======================================================
  {
    displayName: 'Billing',
    iconName: 'receipt_long',
    category: 'Finance',
    route: '/billing',
  },
  {
    displayName: 'Fees Management',
    iconName: 'payments',
    category: 'Finance',
    route: '/fees',
  },
  {
    displayName: 'Financials',
    iconName: 'account_balance_wallet',
    category: 'Finance',
    route: '/financial-management',
  },
  {
    displayName: 'Inventory Management',
    iconName: 'inventory_2',
    category: 'Finance',
    route: '/inventory',
  },
  {
    displayName: 'Payment Plan',
    iconName: 'credit_score',
    category: 'Finance',
    route: '/payment-plans',
  },
  {
    displayName: 'Procurement Management',
    iconName: 'shopping_basket',
    category: 'Finance',
    route: '/procurement-management',
  },
  {
    displayName: 'Receipting',
    iconName: 'point_of_sale',
    category: 'Finance',
    route: '/receipts',
  },
  {
    displayName: 'Supplier Portal',
    iconName: 'store',
    category: 'Finance',
    route: '/suppliers',
  },
  {
    displayName: 'Voucher Management',
    iconName: 'confirmation_number',
    category: 'Finance',
    route: '/vouchers',
  },

  // =======================================================
  // ==                   Logistics                       ==
  // =======================================================
  {
    displayName: 'Fleet Management',
    iconName: 'local_shipping',
    category: 'Logistics',
    route: '/fleet',
  },
  {
    displayName: 'Vehicle Daily Logs',
    iconName: 'book_online',
    category: 'Logistics',
    route: '/vehicle-logs',
  },
  {
    displayName: 'Vehicle Request',
    iconName: 'move_to_inbox',
    category: 'Logistics',
    route: '/vehicle-requests',
  },

  // =======================================================
  // ==                 System Settings                   ==
  // =======================================================
  {
    displayName: 'Internal Audit',
    iconName: 'fact_check',
    category: 'SystemSettings',
    route: '/internal-audit',
  },
  {
    displayName: 'Parameters',
    iconName: 'tune',
    category: 'SystemSettings',
    route: '/parameters',
  },
  {
    displayName: 'Payment Gateway',
    iconName: 'add_card',
    category: 'SystemSettings',
    route: '/payment-gateway',
  },
  {
    displayName: 'Security',
    iconName: 'security',
    category: 'SystemSettings',
    route: '/security',
  },
  {
    displayName: 'Users Management',
    iconName: 'admin_panel_settings',
    category: 'SystemSettings',
    route: '/system-settings',
  },
  {
    displayName: 'Utilities',
    iconName: 'construction',
    category: 'SystemSettings',
    route: '/utilities',
  },

];
