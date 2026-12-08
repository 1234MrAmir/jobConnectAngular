import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { FeaturedJobCard } from '../../shared/featured-job-card/featured-job-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, BrandHeader, FeaturedJobCard, BottomNav],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private readonly router: Router) { }
  readonly query = signal('');

  /// New data comment....!

  // Set and Get Methhod done ohk
  searchText = signal('');

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText.set(input.value);

  }

  openSearch(): void {
    this.router.navigateByUrl('/jobs');
  }

  onApply(_jobId: number): void {
    this.router.navigateByUrl('/jobs');
  }
}
