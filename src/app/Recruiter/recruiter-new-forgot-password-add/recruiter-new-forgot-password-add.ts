import { Component, signal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { newAddPassword } from '../../services/ICommonInterface';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-recruiter-new-forgot-password-add',
  styleUrl: './recruiter-new-forgot-password-add.css',
  templateUrl: './recruiter-new-forgot-password-add.html',
})
export class RecruiterNewForgotPasswordAdd {
  email = '';
  isSubmittedResetPasswordForm = signal(false);
  showPassword = false;
  error = signal('');
  isLoading = signal(false);

  constructor(private service: CommonService, private router: Router, private activerouter: ActivatedRoute,) { };
  ngOnInit(): void {
    this.activerouter.queryParamMap.subscribe((params: ParamMap) => {
      this.email = params.get('email') ?? '';
    });
  }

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
      newPassword: new FormControl('', Validators.required),
      confirmPassword: new FormControl('', Validators.required),
    },
    { validators: this.passwordMatchValidator }

  );


  get newPassword() { return this.resetPasswordForm.get('newPassword') };
  get confirmPassword() { return this.resetPasswordForm.get('confirmPassword') };



  resetPasswordFormSubmit() {

    this.isSubmittedResetPasswordForm.set(true);
    if (this.resetPasswordForm.invalid) {
      return;
    }
    this.isLoading.set(true);
    const data = this.resetPasswordForm.value;
    const payload: newAddPassword = {
      email: this.email ?? '',
      PasswordHash: data.newPassword ?? ''
    };


    this.service.newForgotPasswordAdd(payload).subscribe({
      next: (res: any) => {
        this.isLoading.set(false);
        if (res) {
          this.router.navigate(['/recruiter-login']);
          console.log(res);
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
