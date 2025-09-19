import { TestBed } from '@angular/core/testing';

import { PayrollPayGradeService } from './payroll-pay-grade.service';

describe('PayrollPayGradeService', () => {
  let service: PayrollPayGradeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollPayGradeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
