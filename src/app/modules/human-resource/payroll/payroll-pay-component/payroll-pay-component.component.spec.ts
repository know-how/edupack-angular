import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollPayComponentComponent } from './payroll-pay-component.component';

describe('PayrollPayComponentComponent', () => {
  let component: PayrollPayComponentComponent;
  let fixture: ComponentFixture<PayrollPayComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollPayComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollPayComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
