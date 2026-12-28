import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminPatientExams } from './admin-patient-exams';

describe('AdminPatientExams', () => {
  let component: AdminPatientExams;
  let fixture: ComponentFixture<AdminPatientExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPatientExams],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminPatientExams);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
