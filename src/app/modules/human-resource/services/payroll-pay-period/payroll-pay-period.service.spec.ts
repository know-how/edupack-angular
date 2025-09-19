import { TestBed } from '@angular/core/testing';

import { PayrollPayPeriodService } from './payroll-pay-period.service';

describe('PayrollPayPeriodService', () => {
  let service: PayrollPayPeriodService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollPayPeriodService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
