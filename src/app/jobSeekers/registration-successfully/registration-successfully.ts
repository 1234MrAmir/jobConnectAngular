import { Component } from '@angular/core';
import { BrandLogo } from '../../shared/brand-logo/brand-logo';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BrandLogo, RouterLink],
  selector: 'app-registration-successfully',
  styleUrl: './registration-successfully.css',
  templateUrl: './registration-successfully.html',
})
export class RegistrationSuccessfully {}
