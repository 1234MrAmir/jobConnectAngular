import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonService } from '../../services/common-service';
import { IUserRegister } from '../../services/ICommonInterface';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-registration',
  styleUrl: './registration.css',
  templateUrl: './registration.html',
})

export class Registration {
isLoading = false;
  showPassword = false;
  showConfirmPassword = false;
  isSubmitted = false;

  constructor(private service: CommonService, private router: Router) { };

  register = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(20)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.maxLength(10)]),
    role: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
    confirmPassword: new FormControl('', Validators.required)
  },
    { validators: passwordMatchValidator() }
  );

  get name() { return this.register.get('name') };
  get email() { return this.register.get('email') };
  get phone() { return this.register.get('phone') };
  get role() { return this.register.get('role') };
  get password() { return this.register.get('password') };
  get confirmPassword() { return this.register.get('confirmPassword') };




  SubmitRegistrationForm() {
  this.isSubmitted = true;
  if (this.register.invalid || this.isLoading) {
    return;
  }

  this.isLoading = true;
  const registerUser = this.register.value;

  const user: IUserRegister = {
    fullName: registerUser.name ?? '',
    email: registerUser.email ?? '',
    phoneNumber: registerUser.phone ?? '',
    roleName: registerUser.role ?? '',
    passwordHash: registerUser.password ?? ''
  };

  this.service.userRegistrataion(user).subscribe({
    next: (res) => {
      if (res) {
        this.router.navigate(['verify-email-otp'], {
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


