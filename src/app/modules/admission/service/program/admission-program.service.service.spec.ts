import { TestBed } from '@angular/core/testing';

import { AdmissionProgramServiceService } from './admission-program.service.service';

describe('AdmissionProgramServiceService', () => {
  let service: AdmissionProgramServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdmissionProgramServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
