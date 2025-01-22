import { TestBed } from '@angular/core/testing';

import { JobVacantService } from './job-vacant.service';

describe('JobVacantService', () => {
  let service: JobVacantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JobVacantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
