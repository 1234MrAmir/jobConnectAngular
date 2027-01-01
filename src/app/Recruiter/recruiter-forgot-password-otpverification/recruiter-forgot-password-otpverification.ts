import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../services/common-service';
import { VerifyEmailOtpDto } from '../../services/ICommonInterface';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-recruiter-forgot-password-otpverification',
  styleUrl: './recruiter-forgot-password-otpverification.css',
  templateUrl: './recruiter-forgot-password-otpverification.html',
})
export class RecruiterForgotPasswordOTPVerification {
  email = '';
  otpDigits: string[] = ['', '', '', '', '', ''];
  seconds = 300;
  time = '05:00';
  interval: any;
  isVerifying = false;
  otpApiError = signal('');


  constructor(
    private activerouter: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private service: CommonService,
    private router: Router) { }

  ngOnInit(): void {
    this.activerouter.queryParamMap.subscribe((params: ParamMap) => {
      this.email = params.get('email') ?? '';
    });
    this.startTimer();
  }

  // Validataion Error
  verifyOtp = new FormGroup({
    validotp: new FormControl('', [Validators.required, Validators.minLength(6)])
  });
  get validotp() { return this.verifyOtp.get('validotp') };

  onOtpInput(event: Event, index: number, container: HTMLElement) {
    const input = event.target as HTMLInputElement;
    this.otpDigits[index] = input.value;
    this.validotp?.setValue(this.otpDigits.join(''));
    this.validotp?.markAsTouched();

    const inputs = container.querySelectorAll<HTMLInputElement>('input');
    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  }

  // 5 Minute Timer for the OTP verificataion
  startTimer() {
    clearInterval(this.interval);
    this.seconds = 300;
    this.time = '05:00';

    this.interval = setInterval(() => {
      if (this.seconds > 0) {
        this.seconds--;
        const m = String(Math.floor(this.seconds / 60)).padStart(2, '0');
        const s = String(this.seconds % 60).padStart(2, '0');
        this.time = `${m}:${s}`;
        this.cdr.detectChanges();
      } else {
        clearInterval(this.interval);
      }
    }, 1000);
  }



  otpSubmit() {
    this.validotp?.markAsTouched();
    if (this.verifyOtp.invalid || this.isVerifying)
      return;

    this.isVerifying = true;

    const payload: VerifyEmailOtpDto = {
      email: this.email,
      otpHash: this.validotp?.value ?? ''
    };

    this.service.forgotPasswordOTPVerification(payload).subscribe({
      next: (res) => {
        if (res) {
          this.isVerifying = false;
          this.router.navigate(['recruiter-new-forgot-password-add'], {
            queryParams: { email: this.email }
          });
          // this.router.navigate(['registration-successfully']);
          console.log(res);
        }
      },
      error: (err) => {
        this.isVerifying = false;
        console.error("OTP verification Failed", err);
        this.otpApiError.set(err?.error?.message);
      }
    });
  }
}
