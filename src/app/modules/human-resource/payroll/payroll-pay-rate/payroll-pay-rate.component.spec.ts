import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollPayRateComponent } from './payroll-pay-rate.component';

describe('PayrollPayRateComponent', () => {
  let component: PayrollPayRateComponent;
  let fixture: ComponentFixture<PayrollPayRateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollPayRateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollPayRateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
