import { Component, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { IresetPass } from '../../services/ICommonInterface';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reset-password',
  styleUrl: './reset-password.css',
  templateUrl: './reset-password.html',
})
export class ResetPassword {
  isSubmittedResetPasswordForm = signal(false);
  showPassword = false;
  error = signal('');
  isLoading = signal(false);

  constructor(private service: CommonService,
    private jwtService: JwtService,
    private router: Router) { };

  passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const newPass = control.get('newPassword');
    const confirmPass = control.get('confirmPassword');

    if (!newPass || !confirmPass) {
      return null;
    }

    // Agar confirmPassword mein pehle se koi aur error hai (jaise required) toh use disturb mat karo
    const existingErrors = confirmPass.errors ? { ...confirmPass.errors } : null;

    if (confirmPass.value && newPass.value !== confirmPass.value) {
      confirmPass.setErrors({ ...(existingErrors || {}), passwordMismatch: true });
      return { passwordMismatch: true };
    }

    if (existingErrors && 'passwordMismatch' in existingErrors) {
      delete existingErrors['passwordMismatch'];
      confirmPass.setErrors(Object.keys(existingErrors).length ? existingErrors : null);
    }

    return null;
  };

  resetPasswordForm = new FormGroup(
    {
      oldPassword: new FormControl('', Validators.required),
      newPassword: new FormControl('', Validators.required),
      confirmPassword: new FormControl('', Validators.required),
    },
    { validators: this.passwordMatchValidator }

  );


  get oldPassword() { return this.resetPasswordForm.get('oldPassword') };
  get newPassword() { return this.resetPasswordForm.get('newPassword') };
  get confirmPassword() { return this.resetPasswordForm.get('confirmPassword') };



  resetPasswordFormSubmit() {
    
    this.isSubmittedResetPasswordForm.set(true);
    if (this.resetPasswordForm.invalid) {
      return;
    }
    let userId = Number(this.jwtService.getUserData()?.userId ?? '');
    const data = this.resetPasswordForm.value;
    const resetPassData: IresetPass = {
      UserId: userId ?? '',
      PasswordHash: data.oldPassword ?? '',
      NewPasswordHash: data.newPassword ?? ''
    };

    this.isLoading.set(true);
    this.service.resetPassword(resetPassData).subscribe({
      next: (res: any) => {
        this.isLoading.set(false);
        if (res) {
          this.jwtService.removeToken();
          this.router.navigate(['/login'])
          // console.log(res.message || res.Message || 'Password updated successfully');
        }
      },
      error: (err) => {
        // console.error(err?.error?.message || err?.error?.Message || 'Failed to reset password');   
        //  console.log('Full Error:', err);
        const msg =
          err?.error?.Message ??
          err?.error?.message ??
          err?.error?.title ??
          (typeof err?.error === 'string' ? err.error : null) ??
          'Failed to reset password';
        this.error?.set(msg);
        this.isLoading.set(false);
      }
    });
  }
}
