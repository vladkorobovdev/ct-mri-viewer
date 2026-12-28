import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SharedExams } from './shared-exams';

describe('SharedExams', () => {
  let component: SharedExams;
  let fixture: ComponentFixture<SharedExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharedExams],
    }).compileComponents();

    fixture = TestBed.createComponent(SharedExams);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
