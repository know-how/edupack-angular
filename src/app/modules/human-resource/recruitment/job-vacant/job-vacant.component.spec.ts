import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobVacantComponent } from './job-vacant.component';

describe('JobVacantComponent', () => {
  let component: JobVacantComponent;
  let fixture: ComponentFixture<JobVacantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobVacantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JobVacantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
