import { TestBed } from '@angular/core/testing';

import { PayrollDashboardService } from './payroll-dashboard.service';

describe('PayrollManagementService', () => {
  let service: PayrollDashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollDashboardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
