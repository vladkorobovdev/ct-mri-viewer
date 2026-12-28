import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminSharedExams } from './admin-shared-exams';

describe('AdminSharedExams', () => {
  let component: AdminSharedExams;
  let fixture: ComponentFixture<AdminSharedExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSharedExams],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminSharedExams);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
