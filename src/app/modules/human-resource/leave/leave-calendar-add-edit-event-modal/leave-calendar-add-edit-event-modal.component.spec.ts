import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeaveCalendarAddEditEventModalComponent } from './leave-calendar-add-edit-event-modal.component';

describe('LeaveCalendarAddEditEventModalComponent', () => {
  let component: LeaveCalendarAddEditEventModalComponent;
  let fixture: ComponentFixture<LeaveCalendarAddEditEventModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveCalendarAddEditEventModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeaveCalendarAddEditEventModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
