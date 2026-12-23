import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterRegistrationSuccessfully } from './recruiter-registration-successfully';

describe('RecruiterRegistrationSuccessfully', () => {
  let component: RecruiterRegistrationSuccessfully;
  let fixture: ComponentFixture<RecruiterRegistrationSuccessfully>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterRegistrationSuccessfully],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterRegistrationSuccessfully);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
