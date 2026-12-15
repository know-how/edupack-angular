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
    color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    description: 'Manage student applications, enrolments and intake processes'
  },
  {
    displayName: 'Event Management',
    iconName: 'event',
    category: 'Administration',
    route: '/events',
    color: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    description: 'Plan, organise and track institutional events and activities'
  },
  {
    displayName: 'File Management',
    iconName: 'folder_managed',
    category: 'Administration',
    route: '/file-management',
    color: 'linear-gradient(135deg, #f59e0b, #d97706)',
    description: 'Centralised document storage, sharing and version control'
  },
  {
    displayName: 'File Movement',
    iconName: 'folder_shared',
    category: 'Administration',
    route: '/file-movement',
    color: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    description: 'Register physical files, borrowing requests, issues and transfers'
  },
  {
    displayName: 'Property Management',
    iconName: 'apartment',
    category: 'Administration',
    route: '/property-management',
    color: 'linear-gradient(135deg, #14b8a6, #0f766e)',
    description: 'Property register, ownership changes, disconnections and documents'
  },
  {
    displayName: 'Governance Risk & Compliance',
    iconName: 'gavel',
    category: 'Administration',
    route: '/grc',
    color: 'linear-gradient(135deg, #ef4444, #b91c1c)',
    description: 'Governance frameworks, risk registers and compliance tracking'
  },
  {
    displayName: 'Hostel Management',
    iconName: 'night_shelter',
    category: 'Administration',
    route: '/hostel-management',
    color: 'linear-gradient(135deg, #06b6d4, #0284c7)',
    description: 'Student accommodation, room allocation and maintenance'
  },
  {
    displayName: 'Human Resource',
    iconName: 'groups',
    category: 'Administration',
    route: '/human-resource',
    color: 'linear-gradient(135deg, #10b981, #059669)',
    description: 'Staff records, payroll, leave, recruitment and performance'
  },
  {
    displayName: 'Lecturer Portal',
    iconName: 'school',
    category: 'Administration',
    route: '/lecturers',
    color: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    description: 'Lecturer profiles, course assignments and workload management'
  },
  {
    displayName: 'Project Management',
    iconName: 'workspaces',
    category: 'Administration',
    route: '/projects',
    color: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    description: 'Track institutional projects, milestones and deliverables'
  },
  {
    displayName: 'Student Portal',
    iconName: 'person',
    category: 'Administration',
    route: '/students',
    color: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    description: 'Student records, academic progress and self-service portal'
  },
  // =======================================================
  // ==                   Academics                       ==
  // =======================================================
  {
    displayName: 'Curriculum Management',
    iconName: 'history_edu',
    category: 'Academics',
    route: '/curriculum',
    color: 'linear-gradient(135deg, #a855f7, #7c3aed)',
    description: 'Programmes, courses, syllabi and academic structure'
  },
  {
    displayName: 'Exam Management',
    iconName: 'quiz',
    category: 'Academics',
    route: '/exams',
    color: 'linear-gradient(135deg, #f97316, #ea580c)',
    description: 'Examination scheduling, results entry and grading'
  },
  {
    displayName: 'Examination Board',
    iconName: 'fact_check',
    category: 'Academics',
    route: '/examination-board',
    color: 'linear-gradient(135deg, #ec4899, #db2777)',
    description: 'Board meetings, moderation and results ratification'
  },
  {
    displayName: 'Library Management',
    iconName: 'local_library',
    category: 'Academics',
    route: '/library',
    color: 'linear-gradient(135deg, #84cc16, #65a30d)',
    description: 'Book catalogue, borrowing, returns and digital resources'
  },

  // =======================================================
  // ==                    Financial                      ==
  // =======================================================
  {
    displayName: 'Billing',
    iconName: 'receipt_long',
    category: 'Financial',
    route: '/billing',
    color: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    description: 'Student invoicing, billing cycles and fee structures'
  },
  {
    displayName: 'Fees Management',
    iconName: 'payments',
    category: 'Financial',
    route: '/fees',
    color: 'linear-gradient(135deg, #22c55e, #16a34a)',
    description: 'Fee schedules, waivers and financial assistance management'
  },
  {
    displayName: 'Financials',
    iconName: 'account_balance_wallet',
    category: 'Financial',
    route: '/financial-management',
    color: 'linear-gradient(135deg, #f59e0b, #d97706)',
    description: 'General ledger, charts of accounts and financial reporting'
  },
  {
    displayName: 'Fiscalization',
    iconName: 'receipt',
    category: 'Financial',
    route: '/fiscalization',
    color: 'linear-gradient(135deg, #ef4444, #dc2626)',
    description: 'Tax compliance, fiscal device integration and receipt management'
  },
  {
    displayName: 'Inventory Management',
    iconName: 'inventory_2',
    category: 'Financial',
    route: '/inventory',
    color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    description: 'Stock control, requisitions, and inventory valuation'
  },
  {
    displayName: 'Asset Management',
    iconName: 'inventory',
    category: 'Financial',
    route: '/assets',
    color: 'linear-gradient(135deg, #f97316, #c2410c)',
    description: 'Fixed-asset register, maintenance, disposals and classifications'
  },
  {
    displayName: 'Payment Gateway',
    iconName: 'add_card',
    category: 'Financial',
    route: '/payment-gateway',
    color: 'linear-gradient(135deg, #10b981, #059669)',
    description: 'Online payment integrations and transaction management'
  },
  {
    displayName: 'Payment Plan',
    iconName: 'credit_score',
    category: 'Financial',
    route: '/payment-plans',
    color: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    description: 'Installment arrangements and payment schedule management'
  },
  {
    displayName: 'Procurement Management',
    iconName: 'shopping_basket',
    category: 'Financial',
    route: '/procurement',
    color: 'linear-gradient(135deg, #f97316, #ea580c)',
    description: 'Purchase orders, vendor management and procurement workflows'
  },
  {
    displayName: 'Receipting',
    iconName: 'point_of_sale',
    category: 'Financial',
    route: '/receipts',
    color: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    description: 'Cash receipts, payment acknowledgements and cashier operations'
  },
  {
    displayName: 'Supplier Portal',
    iconName: 'store',
    category: 'Financial',
    route: '/suppliers',
    color: 'linear-gradient(135deg, #a855f7, #9333ea)',
    description: 'Supplier registration, catalogues and invoice submissions'
  },
  {
    displayName: 'Voucher Management',
    iconName: 'confirmation_number',
    category: 'Financial',
    route: '/vouchers',
    color: 'linear-gradient(135deg, #ec4899, #be185d)',
    description: 'Voucher issuance, redemption and tracking'
  },

  // =======================================================
  // ==                     Fleet                         ==
  // =======================================================
  {
    displayName: 'Fleet Management',
    iconName: 'local_shipping',
    category: 'Fleet',
    route: '/fleet',
    color: 'linear-gradient(135deg, #0284c7, #0369a1)',
    description: 'Vehicle registry, maintenance schedules and fuel management'
  },
  {
    displayName: 'Vehicle Daily Logs',
    iconName: 'book_online',
    category: 'Fleet',
    route: '/vehicle-logs',
    color: 'linear-gradient(135deg, #64748b, #475569)',
    description: 'Daily trip records, mileage and driver assignment logs'
  },
  {
    displayName: 'Vehicle Request',
    iconName: 'move_to_inbox',
    category: 'Fleet',
    route: '/vehicle-requests',
    color: 'linear-gradient(135deg, #06b6d4, #0e7490)',
    description: 'Transport requests, approvals and allocation workflows'
  },

  // =======================================================
  // ==                 IT & Settings                     ==
  // =======================================================
  {
    displayName: 'Internal Audit',
    iconName: 'fact_check',
    category: 'IT & Settings',
    route: '/internal-audit',
    color: 'linear-gradient(135deg, #ef4444, #b91c1c)',
    description: 'Audit schedules, findings, action plans and compliance reports'
  },
  {
    displayName: 'Parameters',
    iconName: 'tune',
    category: 'IT & Settings',
    route: '/parameters',
    color: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    description: 'System-wide configuration: campuses, currencies, calendars and more'
  },
  {
    displayName: 'Security',
    iconName: 'security',
    category: 'IT & Settings',
    route: '/security',
    color: 'linear-gradient(135deg, #10b981, #047857)',
    description: 'Authentication settings, audit logs and security policies'
  },
  {
    displayName: 'System Settings',
    iconName: 'settings',
    category: 'IT & Settings',
    route: '/system-settings',
    color: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    description: 'Manage AI, users, roles, groups and system access'
  },
];
