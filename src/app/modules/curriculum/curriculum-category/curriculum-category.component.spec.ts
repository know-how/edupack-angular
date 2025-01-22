import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurriculumCategoryComponent } from './curriculum-category.component';

describe('CurriculumCategoryComponent', () => {
  let component: CurriculumCategoryComponent;
  let fixture: ComponentFixture<CurriculumCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurriculumCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurriculumCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
