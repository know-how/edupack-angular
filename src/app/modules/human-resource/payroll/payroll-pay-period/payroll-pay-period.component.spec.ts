import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollPayPeriodComponent } from './payroll-pay-period.component';

describe('PayrollPayPeriodComponent', () => {
  let component: PayrollPayPeriodComponent;
  let fixture: ComponentFixture<PayrollPayPeriodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollPayPeriodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollPayPeriodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
