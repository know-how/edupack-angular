import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionSelectionCriteriaSetupComponent } from './admission-selection-criteria-setup.component';

describe('AdmissionSelectionCriteriaSetupComponent', () => {
  let component: AdmissionSelectionCriteriaSetupComponent;
  let fixture: ComponentFixture<AdmissionSelectionCriteriaSetupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionSelectionCriteriaSetupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionSelectionCriteriaSetupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
