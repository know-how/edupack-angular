import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurriculumProgramComponent } from './curriculum-program.component';

describe('CurriculumProgramComponent', () => {
  let component: CurriculumProgramComponent;
  let fixture: ComponentFixture<CurriculumProgramComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurriculumProgramComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurriculumProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
