import { TestBed } from '@angular/core/testing';

import { PayrollDeductionTypeService } from './payroll-deduction-type.service';

describe('PayrollDeductionTypeService', () => {
  let service: PayrollDeductionTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollDeductionTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
