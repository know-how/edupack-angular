import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollPayGradeComponent } from './payroll-pay-grade.component';

describe('PayrollPayGradeComponent', () => {
  let component: PayrollPayGradeComponent;
  let fixture: ComponentFixture<PayrollPayGradeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollPayGradeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollPayGradeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
