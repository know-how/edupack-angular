import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionAcademicYearComponent } from './admission-academic-year.component';

describe('AdmissionAcademicYearComponent', () => {
  let component: AdmissionAcademicYearComponent;
  let fixture: ComponentFixture<AdmissionAcademicYearComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionAcademicYearComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionAcademicYearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
