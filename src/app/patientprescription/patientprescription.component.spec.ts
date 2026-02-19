import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientprescriptionComponent } from './patientprescription.component';

describe('PatientprescriptionComponent', () => {
  let component: PatientprescriptionComponent;
  let fixture: ComponentFixture<PatientprescriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientprescriptionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientprescriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
