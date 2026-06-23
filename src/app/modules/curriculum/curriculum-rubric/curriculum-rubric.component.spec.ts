import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurriculumRubicComponent } from './curriculum-rubic.component';

describe('CurriculumRubicComponent', () => {
  let component: CurriculumRubicComponent;
  let fixture: ComponentFixture<CurriculumRubicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurriculumRubicComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurriculumRubicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
