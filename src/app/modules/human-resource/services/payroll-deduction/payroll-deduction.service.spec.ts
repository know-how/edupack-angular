import { TestBed } from '@angular/core/testing';

import { PayrollDeductionService } from './payroll-deduction.service';

describe('PayrollDeductionService', () => {
  let service: PayrollDeductionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollDeductionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
