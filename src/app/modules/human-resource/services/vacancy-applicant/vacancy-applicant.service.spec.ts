import { TestBed } from '@angular/core/testing';

import { VacancyApplicantService } from './vacancy-applicant.service';

describe('VacancyApplicantService', () => {
  let service: VacancyApplicantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VacancyApplicantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
