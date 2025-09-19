import { TestBed } from '@angular/core/testing';

import { PayrollPayTaxService } from './payroll-pay-tax.service';

describe('PayrollPayTaxService', () => {
  let service: PayrollPayTaxService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollPayTaxService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
