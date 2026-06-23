import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramsSetupComponent } from './programs-setup.component';

describe('ProgramsSetupComponent', () => {
  let component: ProgramsSetupComponent;
  let fixture: ComponentFixture<ProgramsSetupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramsSetupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramsSetupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
