import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurriculumGradingCriteriaComponent } from './curriculum-grading-criteria.component';

describe('CurriculumGradingCriteriaComponent', () => {
  let component: CurriculumGradingCriteriaComponent;
  let fixture: ComponentFixture<CurriculumGradingCriteriaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurriculumGradingCriteriaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurriculumGradingCriteriaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
