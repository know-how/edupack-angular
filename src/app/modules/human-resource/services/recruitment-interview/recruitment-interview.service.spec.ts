import { TestBed } from '@angular/core/testing';

import { RecruitmentInterviewService } from './recruitment-interview.service';

describe('RecruitmentInterviewService', () => {
  let service: RecruitmentInterviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecruitmentInterviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
