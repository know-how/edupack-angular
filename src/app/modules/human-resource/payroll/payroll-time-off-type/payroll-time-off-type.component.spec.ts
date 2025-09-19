import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayrollTimeOffTypeComponent } from './payroll-time-off-type.component';

describe('PayrollTimeOffTypeComponent', () => {
  let component: PayrollTimeOffTypeComponent;
  let fixture: ComponentFixture<PayrollTimeOffTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PayrollTimeOffTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayrollTimeOffTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
