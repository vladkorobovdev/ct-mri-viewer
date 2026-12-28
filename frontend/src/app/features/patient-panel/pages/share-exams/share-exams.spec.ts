import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShareExams } from './share-exams';

describe('ShareExams', () => {
  let component: ShareExams;
  let fixture: ComponentFixture<ShareExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShareExams],
    }).compileComponents();

    fixture = TestBed.createComponent(ShareExams);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
