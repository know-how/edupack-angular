import { TestBed } from '@angular/core/testing';

import { PayrollTimeOffTypeService } from './payroll-time-off-type.service';

describe('PayrollTimeOffTypeService', () => {
  let service: PayrollTimeOffTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollTimeOffTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
