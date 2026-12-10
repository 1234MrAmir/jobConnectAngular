import { Component } from '@angular/core';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BrandLogo, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {}
