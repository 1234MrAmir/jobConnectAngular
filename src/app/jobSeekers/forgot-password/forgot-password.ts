import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonService } from '../../services/common-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.css',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  isSubmittedfogortPasswordForm = signal(false);
  apiError = signal('');
  isLoading = signal(false);

  constructor(private service: CommonService, private router: Router) { }

  forgortPassword = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email])
  });

  get email() { return this.forgortPassword.get('email') };

  forgortPasswordFormSubmit() {
    this.isSubmittedfogortPasswordForm.set(true);
    if (this.forgortPassword.invalid) {
      return;
    }
    this.isLoading.set(true);
    const email = (this.forgortPassword.value.email ?? '').trim();
    try {
      this.service.forgotPass(email).subscribe({
        next: (res: any) => {
          if (res) {
            this.isLoading.set(false);
            this.router.navigate(['forgot-password-otp-verification'], {
              queryParams: { email: email }
            });
          }
        },
        error: (err) => {
          this.isLoading.set(false);
          this.apiError.set(err?.error?.message)
        }
      });
    } catch (error) {
      console.log(error);

    }
  }
}
