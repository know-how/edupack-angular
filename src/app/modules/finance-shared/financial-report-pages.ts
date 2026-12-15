import { Component } from '@angular/core';
import { FinancialReportPageComponent } from './financial-report-page.component';

const imports = [FinancialReportPageComponent];

@Component({
  selector: 'app-account-ledger-report', standalone: true, imports,
  template: `<app-financial-report-page title="Account Ledger" endpoint="ledger" [accountFilter]="true"></app-financial-report-page>`
})
export class AccountLedgerReportComponent {}

@Component({
  selector: 'app-trial-balance-report', standalone: true, imports,
  template: `<app-financial-report-page title="Trial Balance" endpoint="trial-balance"></app-financial-report-page>`
})
export class TrialBalanceReportComponent {}

@Component({
  selector: 'app-cashbook-report', standalone: true, imports,
  template: `<app-financial-report-page title="Cashbook" endpoint="cashbook"></app-financial-report-page>`
})
export class CashbookReportComponent {}

@Component({
  selector: 'app-journal-register-report', standalone: true, imports,
  template: `<app-financial-report-page title="Journal Register" endpoint="journal-register"></app-financial-report-page>`
})
export class JournalRegisterReportComponent {}

@Component({
  selector: 'app-income-statement-report', standalone: true, imports,
  template: `<app-financial-report-page title="Income Statement" endpoint="income-statement"></app-financial-report-page>`
})
export class IncomeStatementReportComponent {}

@Component({
  selector: 'app-balance-sheet-report', standalone: true, imports,
  template: `<app-financial-report-page title="Balance Sheet" endpoint="balance-sheet"></app-financial-report-page>`
})
export class BalanceSheetReportComponent {}

@Component({
  selector: 'app-cash-flow-report', standalone: true, imports,
  template: `<app-financial-report-page title="Cash Flow Statement" endpoint="cash-flow"></app-financial-report-page>`
})
export class CashFlowReportComponent {}
