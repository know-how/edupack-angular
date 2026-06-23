import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectionCommitteeComponent } from './selection-committee.component';

describe('SelectionCommitteeComponent', () => {
  let component: SelectionCommitteeComponent;
  let fixture: ComponentFixture<SelectionCommitteeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectionCommitteeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectionCommitteeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
