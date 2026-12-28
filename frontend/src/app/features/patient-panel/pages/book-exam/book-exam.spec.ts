import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookExam } from './book-exam';

describe('BookExam', () => {
  let component: BookExam;
  let fixture: ComponentFixture<BookExam>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookExam],
    }).compileComponents();

    fixture = TestBed.createComponent(BookExam);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
