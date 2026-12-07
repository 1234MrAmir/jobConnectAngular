import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
// import { FEATURED_JOB } from '../../core/job.model';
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
  // readonly featured = FEATURED_JOB;

  constructor(private readonly router: Router) {}

  openSearch(): void {
    this.router.navigateByUrl('/jobs');
  }

  onApply(_jobId: number): void {
    this.router.navigateByUrl('/jobs');
  }
}
