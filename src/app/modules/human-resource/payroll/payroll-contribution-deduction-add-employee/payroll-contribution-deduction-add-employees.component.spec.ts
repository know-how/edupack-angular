import { ComponentFixture, TestBed } from '@angular/core/testing';
import {PayrollContributionDeductionAddEmployeesComponent} from "./payroll-contribution-deduction-add-employees.component";

describe('PayrollDeductionAddEmployeesComponent', () => {
  let component: PayrollContributionDeductionAddEmployeesComponent;
  let fixture: ComponentFixture<PayrollContributionDeductionAddEmployeesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollContributionDeductionAddEmployeesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollContributionDeductionAddEmployeesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
