import { Component } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { IRecruiterRegister } from '../../services/ICommonInterface';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-recruiter-registration',
  styleUrl: './recruiter-registration.css',
  templateUrl: './recruiter-registration.html',
})
export class RecruiterRegistration {
  isLoading = false;
  showPassword = false;
  showConfirmPassword = false;
  isSubmitted = false;

  constructor(private service: CommonService, private router: Router) { };

  register = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(20)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    role: new FormControl('Recruiter', { nonNullable: true }),
    companyName: new FormControl('', [Validators.required]),
    password: new FormControl('', Validators.required),
    confirmPassword: new FormControl('', Validators.required)
  },
    { validators: passwordMatchValidator() }
  );

  get name() { return this.register.get('name') };
  get email() { return this.register.get('email') };
  get phone() { return this.register.get('phone') };
  get role() { return this.register.get('role') };
  get companyName() { return this.register.get('companyName') };
  get password() { return this.register.get('password') };
  get confirmPassword() { return this.register.get('confirmPassword') };




  SubmitRegistrationForm() {
    this.isSubmitted = true;
    if (this.register.invalid || this.isLoading) {
      return;
    }

    this.isLoading = true;
    const registerUser = this.register.value;

    const user: IRecruiterRegister = {
      fullName: registerUser.name ?? '',
      email: registerUser.email ?? '',
      phoneNumber: registerUser.phone ?? '',
      roleName: registerUser.role ?? '',
      companyName: registerUser.companyName ?? '',
      passwordHash: registerUser.password ?? ''
    };

    this.service.recruiterRegistration(user).subscribe({
      next: (res) => {
        if (res) {
          this.router.navigate(['recruiter-email-verify'], {
            queryParams: { email: registerUser.email }
          });
        } else {
          this.isLoading = false;
          console.log('Registration Failed');
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Registration Failed', err);
      }
    });
  };
}

export function passwordMatchValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    if (!confirmPassword) return null;
    return password === confirmPassword ? null : { passwordMismatch: true };
  };
}
