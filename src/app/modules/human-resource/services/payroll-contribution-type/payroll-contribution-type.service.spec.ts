import { TestBed } from '@angular/core/testing';

import { PayrollContributionTypeService } from './payroll-contribution-type.service';

describe('PayrollContributionTypeService', () => {
  let service: PayrollContributionTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PayrollContributionTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
