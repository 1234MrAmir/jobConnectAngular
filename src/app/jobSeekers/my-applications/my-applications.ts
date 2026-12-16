import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';

@Component({
  imports: [RouterLink, BottomNav],
  selector: 'app-my-applications',
  styleUrl: './my-applications.css',
  templateUrl: './my-applications.html',
})
export class MyApplications {}
