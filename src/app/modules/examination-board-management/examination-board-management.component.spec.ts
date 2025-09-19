import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExaminationBoardManagementComponent } from './examination-board-management.component';

describe('ExaminationBoardManagementComponent', () => {
  let component: ExaminationBoardManagementComponent;
  let fixture: ComponentFixture<ExaminationBoardManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExaminationBoardManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExaminationBoardManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
