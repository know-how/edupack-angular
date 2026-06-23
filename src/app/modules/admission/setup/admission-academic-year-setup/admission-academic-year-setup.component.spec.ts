import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionAcademicYearSetupComponent } from './admission-academic-year-setup.component';

describe('AdmissionAcademicYearSetupComponent', () => {
  let component: AdmissionAcademicYearSetupComponent;
  let fixture: ComponentFixture<AdmissionAcademicYearSetupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionAcademicYearSetupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionAcademicYearSetupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
