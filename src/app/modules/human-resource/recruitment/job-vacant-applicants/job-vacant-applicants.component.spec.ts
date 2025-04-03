import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobVacantApplicantsComponent } from './job-vacant-applicants.component';

describe('JobVacantApplicantsComponent', () => {
  let component: JobVacantApplicantsComponent;
  let fixture: ComponentFixture<JobVacantApplicantsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobVacantApplicantsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JobVacantApplicantsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
