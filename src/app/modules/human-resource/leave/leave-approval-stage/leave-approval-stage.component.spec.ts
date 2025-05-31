import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeaveApprovalStageComponent } from './leave-approval-stage.component';

describe('LeaveApprovalStageComponent', () => {
  let component: LeaveApprovalStageComponent;
  let fixture: ComponentFixture<LeaveApprovalStageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveApprovalStageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeaveApprovalStageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
