import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VerifyEmailOtp } from './verify-email-otp';

describe('VerifyEmailOtp', () => {
  let component: VerifyEmailOtp;
  let fixture: ComponentFixture<VerifyEmailOtp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerifyEmailOtp],
    }).compileComponents();

    fixture = TestBed.createComponent(VerifyEmailOtp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
