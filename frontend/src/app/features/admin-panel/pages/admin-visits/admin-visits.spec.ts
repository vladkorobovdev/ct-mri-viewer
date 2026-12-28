import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminVisits } from './admin-visits';

describe('AdminVisits', () => {
  let component: AdminVisits;
  let fixture: ComponentFixture<AdminVisits>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminVisits],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminVisits);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
