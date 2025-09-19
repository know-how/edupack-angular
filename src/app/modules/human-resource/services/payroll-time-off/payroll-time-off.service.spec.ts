import { TestBed } from '@angular/core/testing';

import { PayrollTimeOffService } from './payroll-time-off.service';

describe('PayrollTimeOffService', () => {
  let service: PayrollTimeOffService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollTimeOffService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
