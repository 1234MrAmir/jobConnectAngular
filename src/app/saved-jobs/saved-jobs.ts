import { Component } from '@angular/core';
import { BottomNav } from '../shared/bottom-nav/bottom-nav';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BottomNav, RouterLink],
  selector: 'app-saved-jobs',
  styleUrl: './saved-jobs.css',
  templateUrl: './saved-jobs.html',
})
export class SavedJobs {}
