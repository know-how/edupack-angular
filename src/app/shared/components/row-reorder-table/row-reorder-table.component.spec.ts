import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RowReorderTableComponent } from './row-reorder-table.component';

describe('RowReorderTableComponent', () => {
  let component: RowReorderTableComponent;
  let fixture: ComponentFixture<RowReorderTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RowReorderTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RowReorderTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
