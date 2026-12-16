import { Component } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BottomNav, RouterLink],
  selector: 'app-application-details',
  styleUrl: './application-details.css',
  templateUrl: './application-details.html',
})
export class ApplicationDetails {}
