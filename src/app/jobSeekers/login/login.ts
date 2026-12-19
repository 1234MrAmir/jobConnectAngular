import { Component, signal } from '@angular/core';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonService } from '../../services/common-service';
import { ILoginDto } from '../../services/ICommonInterface';
import { JwtService } from '../../services/jwt-service';

@Component({
  imports: [BrandLogo, RouterLink, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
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
          this.router.navigate(['/dashboard']);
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
