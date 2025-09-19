import { TestBed } from '@angular/core/testing';

import { PayrollContributionService } from './payroll-contribution.service';

describe('PayrollContributionService', () => {
  let service: PayrollContributionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollContributionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
