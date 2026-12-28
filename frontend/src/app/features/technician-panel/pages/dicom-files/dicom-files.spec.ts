import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DicomFiles } from './dicom-files';

describe('DicomFiles', () => {
  let component: DicomFiles;
  let fixture: ComponentFixture<DicomFiles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DicomFiles],
    }).compileComponents();

    fixture = TestBed.createComponent(DicomFiles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
