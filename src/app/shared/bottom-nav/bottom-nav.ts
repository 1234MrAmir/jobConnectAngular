import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type NavKey = 'home' | 'jobs' | 'saved' | 'applications' | 'profile';

interface NavItem {
  key: NavKey;
  label: string;
  route: string | null;
}

@Component({
  selector: 'app-bottom-nav',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './bottom-nav.html',
  styleUrl: './bottom-nav.css',
})
export class BottomNav {
  readonly active = input<NavKey>('home');

  // Only Home and Jobs exist in this build; the other tabs are visual only.
  readonly items: NavItem[] = [
    { key: 'home', label: 'Home', route: '/' },
    { key: 'jobs', label: 'Jobs', route: '/job-list' },
    { key: 'saved', label: 'Saved', route: null },
    { key: 'applications', label: 'Applications', route: null },
    { key: 'profile', label: 'Profile', route: '/profile' }
  ];
}
