import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollPayTaxComponent } from './payroll-pay-tax.component';

describe('PayrollPayTaxComponent', () => {
  let component: PayrollPayTaxComponent;
  let fixture: ComponentFixture<PayrollPayTaxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollPayTaxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollPayTaxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
