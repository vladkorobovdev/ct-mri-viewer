import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientExams } from './patient-exams';

describe('PatientExams', () => {
  let component: PatientExams;
  let fixture: ComponentFixture<PatientExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientExams],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientExams);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
