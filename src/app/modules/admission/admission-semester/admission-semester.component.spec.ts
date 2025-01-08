import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionSemesterComponent } from './admission-semester.component';

describe('AdmissionSemesterComponent', () => {
  let component: AdmissionSemesterComponent;
  let fixture: ComponentFixture<AdmissionSemesterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionSemesterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionSemesterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
