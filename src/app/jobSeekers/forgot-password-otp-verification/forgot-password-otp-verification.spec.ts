import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ForgotPasswordOtpVerification } from './forgot-password-otp-verification';

describe('ForgotPasswordOtpVerification', () => {
  let component: ForgotPasswordOtpVerification;
  let fixture: ComponentFixture<ForgotPasswordOtpVerification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForgotPasswordOtpVerification],
    }).compileComponents();

    fixture = TestBed.createComponent(ForgotPasswordOtpVerification);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
