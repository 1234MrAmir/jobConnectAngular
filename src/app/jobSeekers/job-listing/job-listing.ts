import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JOBS, JobCategory } from '../../core/job.model';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { JobCard } from '../../shared/job-card/job-card';

type Filter = 'All' | JobCategory;

@Component({
  selector: 'app-job-listing',
  imports: [FormsModule, BrandHeader, JobCard, BottomNav],
  templateUrl: './job-listing.html',
  styleUrl: './job-listing.css',
})
export class JobListing {
  readonly filters: Filter[] = ['All', 'Frontend', 'Backend'];

  readonly activeFilter = signal<Filter>('All');
  readonly query = signal('');
  readonly savedIds = signal<ReadonlySet<number>>(new Set());

  readonly jobs = computed(() => {
    const f = this.activeFilter();
    const q = this.query().trim().toLowerCase();
    return JOBS.filter(
      (j) =>
        (f === 'All' || j.category === f) &&
        (!q || `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(q)),
    );
  });

  setFilter(f: Filter): void {
    this.activeFilter.set(f);
  }

  toggleSave(id: number): void {
    this.savedIds.update((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
}
