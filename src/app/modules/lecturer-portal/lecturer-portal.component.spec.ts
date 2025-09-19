import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LecturerPortalComponent } from './lecturer-portal.component';

describe('LecturerPortalComponent', () => {
  let component: LecturerPortalComponent;
  let fixture: ComponentFixture<LecturerPortalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LecturerPortalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LecturerPortalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
