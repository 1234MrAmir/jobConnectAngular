import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterForgotPasswordOTPVerification } from './recruiter-forgot-password-otpverification';

describe('RecruiterForgotPasswordOTPVerification', () => {
  let component: RecruiterForgotPasswordOTPVerification;
  let fixture: ComponentFixture<RecruiterForgotPasswordOTPVerification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterForgotPasswordOTPVerification],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterForgotPasswordOTPVerification);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
