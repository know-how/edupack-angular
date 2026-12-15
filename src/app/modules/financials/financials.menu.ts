import {NavItem} from "../../core/layout/sidenav/nav-item/nav-item";

export const financialsMenu: NavItem[] = [
  {
    navCap: 'Home',
  },
  {
    displayName: 'Dashboard',
    iconName: 'home',
    route: '/financial-management',
    componentLoader: () => import('./financials.component').then(m => m.FinancialsComponent)
  },
  {
    displayName: 'Journal Entries',
    iconName: 'menu_book',
    route: '/financial-management/journals',
    componentLoader: () => import('../finance-shared/finance-pages').then(m => m.JournalEntriesPageComponent)
  },
  {
    navCap: 'Accounting',
  },
  {
    displayName: 'Chart of Accounts',
    iconName: 'account_tree',
    route: '/financial-management/chart-of-accounts',
    componentLoader: () => import('../finance-shared/account-structure-page.component').then(m => m.AccountStructurePageComponent)
  },
  {
    displayName: 'Cost Centres',
    iconName: 'business',
    route: '/financial-management/cost-centres',
    componentLoader: () => import('../finance-shared/cost-centers-page.component').then(m => m.CostCentersPageComponent)
  },
  {
    displayName: 'Fiscal Years',
    iconName: 'calendar_month',
    route: '/financial-management/fiscal-years',
    componentLoader: () => import('../finance-shared/accounting-pages').then(m => m.FiscalYearsPageComponent)
  },
  {
    displayName: 'Accounting Periods',
    iconName: 'event_note',
    route: '/financial-management/fiscal-periods',
    componentLoader: () => import('../finance-shared/accounting-pages').then(m => m.FiscalPeriodsPageComponent)
  },
  {
    displayName: 'Ledger Accounts',
    iconName: 'list_alt',
    route: '/financial-management/ledger-accounts',
    componentLoader: () => import('../finance-shared/accounting-pages').then(m => m.LedgerAccountsPageComponent)
  },
  {
    displayName: 'General Ledger',
    iconName: 'receipt_long',
    route: '/financial-management/general-ledger',
    componentLoader: () => import('../finance-shared/accounting-pages').then(m => m.AccountingTransactionsPageComponent)
  },
  {
    displayName: 'Vote Lines',
    iconName: 'request_quote',
    route: '/financial-management/vote-lines',
    componentLoader: () => import('../finance-shared/vote-lines-page.component').then(m => m.VoteLinesPageComponent)
  },
  {
    navCap: 'Reports',
  },
  {
    displayName: 'Trial Balance',
    iconName: 'balance',
    route: '/financial-management/reports/trial-balance',
    componentLoader: () => import('../finance-shared/financial-report-pages').then(m => m.TrialBalanceReportComponent)
  },
  {
    displayName: 'Account Ledger',
    iconName: 'menu_book',
    route: '/financial-management/reports/ledger',
    componentLoader: () => import('../finance-shared/financial-report-pages').then(m => m.AccountLedgerReportComponent)
  },
  {
    displayName: 'Cashbook',
    iconName: 'payments',
    route: '/financial-management/reports/cashbook',
    componentLoader: () => import('../finance-shared/financial-report-pages').then(m => m.CashbookReportComponent)
  },
  {
    displayName: 'Journal Register',
    iconName: 'receipt_long',
    route: '/financial-management/reports/journal-register',
    componentLoader: () => import('../finance-shared/financial-report-pages').then(m => m.JournalRegisterReportComponent)
  },
  {
    displayName: 'Income Statement',
    iconName: 'trending_up',
    route: '/financial-management/reports/income-statement',
    componentLoader: () => import('../finance-shared/financial-report-pages').then(m => m.IncomeStatementReportComponent)
  },
  {
    displayName: 'Balance Sheet',
    iconName: 'account_balance',
    route: '/financial-management/reports/balance-sheet',
    componentLoader: () => import('../finance-shared/financial-report-pages').then(m => m.BalanceSheetReportComponent)
  },
  {
    displayName: 'Cash Flow Statement',
    iconName: 'waterfall_chart',
    route: '/financial-management/reports/cash-flow',
    componentLoader: () => import('../finance-shared/financial-report-pages').then(m => m.CashFlowReportComponent)
  },
  {
    navCap: 'Budgets',
  },
  {
    displayName: 'Cost Centre Budgets',
    iconName: 'account_balance_wallet',
    route: '/financial-management/budgets',
    componentLoader: () => import('../finance-shared/budget-pages').then(m => m.GeneralBudgetsPageComponent)
  },
  {
    displayName: 'Procurement Budgets',
    iconName: 'shopping_cart',
    route: '/financial-management/budgets/procurement',
    componentLoader: () => import('../finance-shared/budget-pages').then(m => m.ProcurementBudgetsPageComponent)
  },
  {
    displayName: 'Voucher Budgets',
    iconName: 'confirmation_number',
    route: '/financial-management/budgets/voucher',
    componentLoader: () => import('../finance-shared/budget-pages').then(m => m.VoucherBudgetsPageComponent)
  },
]
