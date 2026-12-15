import { Component } from '@angular/core';
import { PayrollManagementModule } from './payroll-management.module';

@Component({
  selector: 'app-payroll-dashboard-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll></app-payroll>',
})
export class PayrollDashboardPageComponent {}

@Component({
  selector: 'app-payroll-management-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-management></app-payroll-management>',
})
export class PayrollManagementPageComponent {}

@Component({
  selector: 'app-payroll-components-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-pay-component></app-payroll-pay-component>',
})
export class PayrollComponentsPageComponent {}

@Component({
  selector: 'app-payroll-rates-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-pay-rate></app-payroll-pay-rate>',
})
export class PayrollRatesPageComponent {}

@Component({
  selector: 'app-payroll-items-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-item></app-payroll-item>',
})
export class PayrollItemsPageComponent {}

@Component({
  selector: 'app-payroll-periods-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-pay-period></app-payroll-pay-period>',
})
export class PayrollPeriodsPageComponent {}

@Component({
  selector: 'app-payroll-grades-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-pay-grade></app-payroll-pay-grade>',
})
export class PayrollGradesPageComponent {}

@Component({
  selector: 'app-payroll-tax-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-pay-tax></app-payroll-pay-tax>',
})
export class PayrollTaxPageComponent {}

@Component({
  selector: 'app-payroll-time-off-types-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-time-off-type></app-payroll-time-off-type>',
})
export class PayrollTimeOffTypesPageComponent {}

@Component({
  selector: 'app-payroll-time-off-page',
  standalone: true,
  imports: [PayrollManagementModule],
  template: '<app-payroll-time-off></app-payroll-time-off>',
})
export class PayrollTimeOffPageComponent {}
