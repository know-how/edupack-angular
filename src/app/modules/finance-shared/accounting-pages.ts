import { Component } from '@angular/core';
import {
  FinanceColumn,
  FinanceField,
  FinanceResourcePageComponent
} from './finance-resource-page.component';

const imports = [FinanceResourcePageComponent];

const accountTypeOptions = [
  { label: 'Asset', value: 'ASSET' },
  { label: 'Liability', value: 'LIABILITY' },
  { label: 'Equity', value: 'EQUITY' },
  { label: 'Revenue', value: 'REVENUE' },
  { label: 'Expense', value: 'EXPENSE' }
];

const normalBalanceOptions = [
  { label: 'Debit', value: 'DEBIT' },
  { label: 'Credit', value: 'CREDIT' }
];

const activeStatusOptions = [
  { label: 'Active', value: 'ACTIVE' },
  { label: 'Inactive', value: 'INACTIVE' }
];

const yesNoOptions = [
  { label: 'Yes', value: true },
  { label: 'No', value: false }
];

@Component({
  selector: 'app-chart-of-accounts-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Chart of Accounts" group="Financials"
    subtitle="Account master classified into classes, sub-classes and categories."
    listEndpoint="/v1/finance/chart-of-accounts"
    createEndpoint="/v1/finance/chart-of-accounts"
    updateEndpoint="/v1/finance/chart-of-accounts"
    deleteEndpoint="/v1/finance/chart-of-accounts"
    [defaults]="{ status: 'ACTIVE', billable: false, taxable: false, normalBalance: 'DEBIT' }"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class ChartOfAccountsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Account #', key: 'accountNumber' },
    { label: 'Account name', key: 'accountName' },
    { label: 'Type', key: 'accountType', type: 'status' },
    { label: 'Normal balance', key: 'normalBalance' },
    { label: 'Status', key: 'status', type: 'status' }
  ];
  fields: FinanceField[] = [
    { key: 'accountNumber', label: 'Account number', required: true, placeholder: 'e.g. 5100' },
    { key: 'accountName', label: 'Account name', required: true },
    { key: 'accountType', label: 'Account type', type: 'select', required: true, options: accountTypeOptions },
    { key: 'normalBalance', label: 'Normal balance', type: 'select', required: true, options: normalBalanceOptions },
    { key: 'description', label: 'Description', type: 'textarea' },
    {
      key: 'financialCategoryClassId', label: 'Category class', type: 'searchable-select',
      optionsEndpoint: '/v1/finance/accounting/classes', optionLabelKey: 'name', optionValueKey: 'id'
    },
    {
      key: 'financialCategorySubClassId', label: 'Category sub-class', type: 'searchable-select',
      optionsEndpoint: '/v1/finance/accounting/sub-classes', optionLabelKey: 'name', optionValueKey: 'id'
    },
    {
      key: 'financialCategoryId', label: 'Category', type: 'searchable-select',
      optionsEndpoint: '/v1/finance/accounting/categories', optionLabelKey: 'name', optionValueKey: 'id'
    },
    { key: 'status', label: 'Status', type: 'select', options: activeStatusOptions },
    { key: 'billable', label: 'Billable', type: 'select', options: yesNoOptions },
    { key: 'taxable', label: 'Taxable', type: 'select', options: yesNoOptions },
    { key: 'bankAccount', label: 'Bank account' },
    { key: 'scope', label: 'Scope' },
    { key: 'price', label: 'Unit price', type: 'number' }
  ];
}

@Component({
  selector: 'app-category-classes-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Account Classes" group="Financials"
    subtitle="Primary statement classifications (assets, liabilities, equity, revenue, expenses)."
    listEndpoint="/v1/finance/accounting/classes"
    createEndpoint="/v1/finance/accounting/classes"
    updateEndpoint="/v1/finance/accounting/classes"
    deleteEndpoint="/v1/finance/accounting/classes"
    [defaults]="{ reportingOrder: 1, type: 'BALANCE_SHEET', debit: true, system: false }"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class CategoryClassesPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Name', key: 'name' },
    { label: 'Order', key: 'reportingOrder' },
    { label: 'Type', key: 'type', type: 'status' },
    { label: 'Debit class', key: 'debit' },
    { label: 'System', key: 'system' }
  ];
  fields: FinanceField[] = [
    { key: 'name', label: 'Class name', required: true },
    { key: 'reportingOrder', label: 'Reporting order', type: 'number', required: true },
    {
      key: 'type', label: 'Statement type', type: 'select', required: true,
      options: [
        { label: 'Balance Sheet', value: 'BALANCE_SHEET' },
        { label: 'Income Statement', value: 'INCOME_STATEMENT' }
      ]
    },
    { key: 'debit', label: 'Debit class', type: 'select', options: yesNoOptions },
    { key: 'system', label: 'System class', type: 'select', options: yesNoOptions }
  ];
}

@Component({
  selector: 'app-category-sub-classes-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Account Sub-classes" group="Financials"
    subtitle="Groupings within each statement classification."
    listEndpoint="/v1/finance/accounting/sub-classes"
    createEndpoint="/v1/finance/accounting/sub-classes"
    updateEndpoint="/v1/finance/accounting/sub-classes"
    deleteEndpoint="/v1/finance/accounting/sub-classes"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class CategorySubClassesPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Name', key: 'name' },
    { label: 'Class ID', key: 'categoryClassId' }
  ];
  fields: FinanceField[] = [
    { key: 'name', label: 'Sub-class name', required: true },
    {
      key: 'categoryClassId', label: 'Category class', type: 'searchable-select', required: true,
      optionsEndpoint: '/v1/finance/accounting/classes', optionLabelKey: 'name', optionValueKey: 'id'
    }
  ];
}

@Component({
  selector: 'app-account-categories-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Account Categories" group="Financials"
    subtitle="Reporting categories nested under sub-classes."
    listEndpoint="/v1/finance/accounting/categories"
    createEndpoint="/v1/finance/accounting/categories"
    updateEndpoint="/v1/finance/accounting/categories"
    deleteEndpoint="/v1/finance/accounting/categories"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class AccountCategoriesPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Name', key: 'name' },
    { label: 'Sub-class ID', key: 'categorySubClassId' },
    { label: 'Reporting order', key: 'reportingOrder' }
  ];
  fields: FinanceField[] = [
    { key: 'name', label: 'Category name', required: true },
    {
      key: 'categorySubClassId', label: 'Category sub-class', type: 'searchable-select', required: true,
      optionsEndpoint: '/v1/finance/accounting/sub-classes', optionLabelKey: 'name', optionValueKey: 'id'
    },
    {
      key: 'reportingOrder', label: 'Reporting order', type: 'select',
      options: [
        { label: 'High', value: 'High' },
        { label: 'Medium', value: 'Medium' },
        { label: 'Low', value: 'Low' }
      ]
    }
  ];
}

@Component({
  selector: 'app-cost-centers-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Cost Centres" group="Financials"
    subtitle="Departments and cost centres used for budgeting and vote lines."
    listEndpoint="/v1/finance/cost-centers"
    createEndpoint="/v1/finance/cost-centers"
    updateEndpoint="/v1/finance/cost-centers"
    deleteEndpoint="/v1/finance/cost-centers"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class CostCentersPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Code', key: 'code' },
    { label: 'Name', key: 'name' },
    { label: 'Description', key: 'description' }
  ];
  fields: FinanceField[] = [
    { key: 'code', label: 'Code', required: true, placeholder: 'e.g. ADMIN' },
    { key: 'name', label: 'Name', required: true },
    { key: 'description', label: 'Description', type: 'textarea' }
  ];
}

@Component({
  selector: 'app-fiscal-years-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Fiscal Years" group="Financials"
    subtitle="Financial years and their posting status. Creating a year initialises ledger accounts."
    listEndpoint="/v1/finance/fiscal-years"
    createEndpoint="/v1/finance/fiscal-years"
    updateEndpoint="/v1/finance/fiscal-years"
    deleteEndpoint="/v1/finance/fiscal-years"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class FiscalYearsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Year', key: 'yearName' },
    { label: 'Start', key: 'startDate', type: 'date' },
    { label: 'End', key: 'endDate', type: 'date' },
    { label: 'Status', key: 'status', type: 'status' }
  ];
  fields: FinanceField[] = [
    { key: 'yearName', label: 'Year name', required: true, placeholder: 'e.g. FY2026' },
    { key: 'startDate', label: 'Start date', type: 'date', required: true },
    { key: 'endDate', label: 'End date', type: 'date', required: true },
    {
      key: 'status', label: 'Status', type: 'select',
      options: [
        { label: 'Open', value: 'OPEN' },
        { label: 'Closed', value: 'CLOSED' },
        { label: 'Pending', value: 'PENDING' }
      ]
    }
  ];
}

@Component({
  selector: 'app-ledger-accounts-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Ledger Accounts" group="Financials"
    subtitle="Per-fiscal-year operating balances initialised from the chart of accounts."
    listEndpoint="/v1/finance/ledger-accounts"
    [columns]="columns" [readOnly]="true"></app-finance-resource-page>`
})
export class LedgerAccountsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Account #', key: 'accountNumber' },
    { label: 'Account name', key: 'accountName' },
    { label: 'Type', key: 'accountType', type: 'status' },
    { label: 'Opening balance', key: 'openingBalance', type: 'currency' },
    { label: 'Current balance', key: 'currentBalance', type: 'currency' },
    { label: 'Fiscal year', key: 'fiscalYear.yearName' }
  ];
}

@Component({
  selector: 'app-fiscal-periods-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="Accounting Periods" group="Financials"
    subtitle="Open and close posting periods within each fiscal year."
    listEndpoint="/v1/finance/fiscal-periods"
    createEndpoint="/v1/finance/fiscal-periods"
    updateEndpoint="/v1/finance/fiscal-periods"
    deleteEndpoint="/v1/finance/fiscal-periods"
    [columns]="columns" [fields]="fields"></app-finance-resource-page>`
})
export class FiscalPeriodsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Period', key: 'name' },
    { label: 'Start', key: 'startDate', type: 'date' },
    { label: 'End', key: 'endDate', type: 'date' },
    { label: 'Status', key: 'status', type: 'status' }
  ];
  fields: FinanceField[] = [
    {
      key: 'fiscalYearId', label: 'Fiscal year', type: 'searchable-select', required: true,
      optionsEndpoint: '/v1/finance/fiscal-years', optionLabelKey: 'yearName', optionValueKey: 'id'
    },
    { key: 'name', label: 'Period name', required: true, placeholder: 'e.g. Q1 2026' },
    { key: 'startDate', label: 'Start date', type: 'date', required: true },
    { key: 'endDate', label: 'End date', type: 'date', required: true },
    {
      key: 'status', label: 'Status', type: 'select',
      options: [
        { label: 'Open', value: 'OPEN' },
        { label: 'Closed', value: 'CLOSED' }
      ]
    }
  ];
}

@Component({
  selector: 'app-accounting-transactions-page',
  standalone: true,
  imports,
  template: `<app-finance-resource-page title="General Ledger" group="Financials"
    subtitle="Posted journal lines from the general ledger (accounting transactions)."
    listEndpoint="/v1/finance/accounting/transactions"
    [columns]="columns" [readOnly]="true"></app-finance-resource-page>`
})
export class AccountingTransactionsPageComponent {
  columns: FinanceColumn[] = [
    { label: 'Entry #', key: 'entryNumber' },
    { label: 'Date', key: 'entryDate', type: 'date' },
    { label: 'Account #', key: 'accountNumber' },
    { label: 'Account', key: 'accountName' },
    { label: 'Description', key: 'journalDescription' },
    { label: 'Debit', key: 'debitAmount', type: 'currency' },
    { label: 'Credit', key: 'creditAmount', type: 'currency' },
    { label: 'Status', key: 'status', type: 'status' }
  ];
}
