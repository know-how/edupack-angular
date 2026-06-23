import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionSemesterSetupComponent } from './admission-semester-setup.component';

describe('AdmissionSemesterSetupComponent', () => {
  let component: AdmissionSemesterSetupComponent;
  let fixture: ComponentFixture<AdmissionSemesterSetupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionSemesterSetupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionSemesterSetupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
