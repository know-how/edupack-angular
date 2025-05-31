import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HostelCategoryComponent } from './hostel-category.component';

describe('HostelCategoryComponent', () => {
  let component: HostelCategoryComponent;
  let fixture: ComponentFixture<HostelCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostelCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HostelCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
