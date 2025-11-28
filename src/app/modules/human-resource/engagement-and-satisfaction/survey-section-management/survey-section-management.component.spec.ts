import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveySectionManagementComponent } from './survey-section-management.component';

describe('SurveySectionManagementComponent', () => {
  let component: SurveySectionManagementComponent;
  let fixture: ComponentFixture<SurveySectionManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveySectionManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurveySectionManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
