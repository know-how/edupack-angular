import { TestBed } from '@angular/core/testing';

import { LeaveApprovalStageService } from './leave-approval-stage.service';

describe('LeaveApprovalStageService', () => {
  let service: LeaveApprovalStageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LeaveApprovalStageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
