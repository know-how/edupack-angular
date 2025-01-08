import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionProgramComponent } from './admission-program.component';

describe('AdmissionProgramComponent', () => {
  let component: AdmissionProgramComponent;
  let fixture: ComponentFixture<AdmissionProgramComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionProgramComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
