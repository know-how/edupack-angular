import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollTimeOffComponent } from './payroll-time-off.component';

describe('PayrollTimeOffComponent', () => {
  let component: PayrollTimeOffComponent;
  let fixture: ComponentFixture<PayrollTimeOffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollTimeOffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollTimeOffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
