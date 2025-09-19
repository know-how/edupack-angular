import { TestBed } from '@angular/core/testing';

import { PayrollComponentService } from './payroll-component.service';

describe('PayrollComponentService', () => {
  let service: PayrollComponentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollComponentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
