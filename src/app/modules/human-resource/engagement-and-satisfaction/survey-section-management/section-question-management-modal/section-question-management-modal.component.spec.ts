import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionQuestionManagementModalComponent } from './section-question-management-modal.component';

describe('SectionQuestionManagementModalComponent', () => {
  let component: SectionQuestionManagementModalComponent;
  let fixture: ComponentFixture<SectionQuestionManagementModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionQuestionManagementModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionQuestionManagementModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
