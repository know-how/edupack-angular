import { TestBed } from '@angular/core/testing';

import { AdmissionSemesterServiceService } from './admission-semester.service.service';

describe('AdmissionSemesterServiceService', () => {
  let service: AdmissionSemesterServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdmissionSemesterServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
