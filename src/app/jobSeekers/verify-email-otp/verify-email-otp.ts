import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { VerifyEmailOtpDto } from '../../services/ICommonInterface';
import { CommonService } from '../../services/common-service';

@Component({
  imports: [RouterLink, ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-verify-email-otp',
  styleUrl: './verify-email-otp.css',
  templateUrl: './verify-email-otp.html',
})
export class VerifyEmailOtp {
  email = '';
  otpDigits: string[] = ['', '', '', '', '', ''];
  seconds = 300;
  time = '05:00';
  interval: any;
  isVerifying = false;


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

  // Submit Email and OTP by API Calling
  // otpSubmit() {
  //   this.validotp?.markAsTouched();
  //   if (this.verifyOtp.invalid)
  //     return;

  //   const value: VerifyEmailOtpDto = {
  //     email: this.email,
  //     otpHash: this.validotp?.value ?? ''
  //   };

  //   this.service.userEmailOTP_Verification(value).subscribe((res) => {
  //     if (res) {
  //       this.router.navigate(['registration-successfully'])
  //       // console.log("Go to Login");
        
  //     }
  //     else {
  //       console.log("Registration Failed");
  //     }
  //   })
  // }

  otpSubmit() {
  this.validotp?.markAsTouched();
  if (this.verifyOtp.invalid || this.isVerifying)
    return;

  this.isVerifying = true;

  const value: VerifyEmailOtpDto = {
    email: this.email,
    otpHash: this.validotp?.value ?? ''
  };

  this.service.userEmailOTP_Verification(value).subscribe({
    next: (res) => {
      if (res) {
        this.router.navigate(['registration-successfully']);
        // console.log("Go to Login");
      } else {
        this.isVerifying = false;
        console.log("Registration Failed");
      }
    },
    error: (err) => {
      this.isVerifying = false;
      console.error("Registration Failed", err);
    }
  });
}
}
