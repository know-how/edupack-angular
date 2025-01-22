import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurriculumOutcomeComponent } from './curriculum-outcome.component';

describe('CurriculumOutcomeComponent', () => {
  let component: CurriculumOutcomeComponent;
  let fixture: ComponentFixture<CurriculumOutcomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurriculumOutcomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurriculumOutcomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
