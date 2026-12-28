import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToServe } from './to-serve';

describe('ToServe', () => {
  let component: ToServe;
  let fixture: ComponentFixture<ToServe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToServe],
    }).compileComponents();

    fixture = TestBed.createComponent(ToServe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
