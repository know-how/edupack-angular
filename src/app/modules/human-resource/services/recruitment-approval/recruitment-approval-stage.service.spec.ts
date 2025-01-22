import { TestBed } from '@angular/core/testing';

import { RecruitmentApprovalStageService } from './recruitment-approval-stage.service';

describe('RecruitmentApprovalStageService', () => {
  let service: RecruitmentApprovalStageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecruitmentApprovalStageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
