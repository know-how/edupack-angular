import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollContributionDeductionManagementComponent } from './payroll-contribution-deduction-management.component';

describe('PayrollContributionManagementComponent', () => {
  let component: PayrollContributionDeductionManagementComponent;
  let fixture: ComponentFixture<PayrollContributionDeductionManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollContributionDeductionManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollContributionDeductionManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
