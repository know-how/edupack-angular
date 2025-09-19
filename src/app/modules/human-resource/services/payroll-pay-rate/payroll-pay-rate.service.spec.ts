import { TestBed } from '@angular/core/testing';

import { PayrollPayRateService } from './payroll-pay-rate.service';

describe('PayrollPayRateService', () => {
  let service: PayrollPayRateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollPayRateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
