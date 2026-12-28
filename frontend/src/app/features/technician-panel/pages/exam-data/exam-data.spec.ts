import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExamData } from './exam-data';

describe('ExamData', () => {
  let component: ExamData;
  let fixture: ComponentFixture<ExamData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExamData],
    }).compileComponents();

    fixture = TestBed.createComponent(ExamData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
