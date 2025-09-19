import { TestBed } from '@angular/core/testing';

import { PayrollItemService } from './payroll-item.service';

describe('PayrollItemService', () => {
  let service: PayrollItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollItemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
