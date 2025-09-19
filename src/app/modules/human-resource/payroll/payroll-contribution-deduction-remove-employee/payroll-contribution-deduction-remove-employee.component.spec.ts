import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollContributionDeductionRemoveEmployeeComponent } from './payroll-contribution-deduction-remove-employee.component';

describe('PayrollContributionDeductionRemoveEmployeeComponent', () => {
  let component: PayrollContributionDeductionRemoveEmployeeComponent;
  let fixture: ComponentFixture<PayrollContributionDeductionRemoveEmployeeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollContributionDeductionRemoveEmployeeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollContributionDeductionRemoveEmployeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
