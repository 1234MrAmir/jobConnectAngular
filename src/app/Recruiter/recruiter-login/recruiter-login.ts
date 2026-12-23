import { Component, signal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { Router } from '@angular/router';
import { JwtService } from '../../services/jwt-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ILoginDto } from '../../services/ICommonInterface';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';

@Component({
  imports: [ReactiveFormsModule, BrandLogo],
  selector: 'app-recruiter-login',
  styleUrl: './recruiter-login.css',
  templateUrl: './recruiter-login.html',
})
export class RecruiterLogin {
  loginError = signal<string>('');
  showPassword = false;
  isSubmitted = false;
  isLoggingIn = false;
  constructor(private service: CommonService, private JwtService: JwtService, private router: Router) { }

  loginForm = new FormGroup(
    {
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    }
  )
  get email() { return this.loginForm.get('email') };
  get password() { return this.loginForm.get('password') }

  loginFormSubmit() {
    this.isSubmitted = true;

    if (this.loginForm.invalid || this.isLoggingIn) {
      return;
    }

    this.isLoggingIn = true;
    const data = this.loginForm.value;

    const loginData: ILoginDto = {
      email: data.email ?? '',
      passwordHash: data.password ?? ''
    };

    this.service.userLogin(loginData).subscribe({
      next: (res) => {
        if (res?.jwtToken) {
          this.JwtService.setToken(res.jwtToken);
          // console.log('Login Successfully');
          this.router.navigate(['/recruiter-dashboard']);
        } else {
          this.isLoggingIn = false;
          console.log(res);
        }
      },
      error: (err) => {
        this.isLoggingIn = false;
        // console.log(err?.error?.message);
        this.loginError.set(err?.error?.message)
      }
    });
  }
}
