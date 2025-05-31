import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeaveAttachmentTypeComponent } from './leave-attachment-type.component';

describe('LeaveAttachmentTypeComponent', () => {
  let component: LeaveAttachmentTypeComponent;
  let fixture: ComponentFixture<LeaveAttachmentTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveAttachmentTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeaveAttachmentTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
