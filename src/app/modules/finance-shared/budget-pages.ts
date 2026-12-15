import { Component } from '@angular/core';
import { BudgetPageComponent } from './budget-page.component';

@Component({
  selector: 'app-general-budgets-page',
  standalone: true,
  imports: [BudgetPageComponent],
  template: `<app-budget-page title="Cost Centre Budgets" group="Financials"
    subtitle="GENERAL budgets: departmental / cost-centre operating budgets for planning and reporting (also selectable by Procurement as GENERAL budgets)."
    budgetType="GENERAL"></app-budget-page>`
})
export class GeneralBudgetsPageComponent {}

@Component({
  selector: 'app-procurement-budgets-page',
  standalone: true,
  imports: [BudgetPageComponent],
  template: `<app-budget-page title="Procurement Budget Lines" group="Procurement"
    subtitle="PROCUREMENT budgets: financial budget lines picked by Procurement requisitions for validation, commitment and available-balance viewing."
    budgetType="PROCUREMENT"></app-budget-page>`
})
export class ProcurementBudgetsPageComponent {}

@Component({
  selector: 'app-voucher-budgets-page',
  standalone: true,
  imports: [BudgetPageComponent],
  template: `<app-budget-page title="Voucher Budget Lines" group="Voucher Management"
    subtitle="VOUCHER budgets: planning budgets for voucher operations. Voucher create/pay validations use Financials -> Vote Lines (department budget roll-up)."
    budgetType="VOUCHER"></app-budget-page>`
})
export class VoucherBudgetsPageComponent {}
