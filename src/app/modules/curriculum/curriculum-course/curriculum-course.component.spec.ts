import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurriculumCourseComponent } from './curriculum-course.component';

describe('CurriculumCourseComponent', () => {
  let component: CurriculumCourseComponent;
  let fixture: ComponentFixture<CurriculumCourseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurriculumCourseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurriculumCourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
