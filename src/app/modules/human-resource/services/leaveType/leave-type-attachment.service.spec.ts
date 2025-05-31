import { TestBed } from '@angular/core/testing';

import { LeaveTypeAttachmentService } from './leave-type-attachment.service';

describe('LeaveTypeAttachmentService', () => {
  let service: LeaveTypeAttachmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LeaveTypeAttachmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
