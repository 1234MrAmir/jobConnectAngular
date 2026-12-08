import { Component, computed, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { JobCard } from '../../shared/job-card/job-card';
import { Ijob } from '../../services/ICommonInterface';
import { CommonService } from '../../services/common-service';


@Component({
  selector: 'app-job-listing',
  imports: [FormsModule, BrandHeader, JobCard, BottomNav],
  templateUrl: './job-listing.html',
  styleUrl: './job-listing.css',
})
export class JobListing {
  constructor(private service: CommonService) { }
  readonly query = signal('');
  readonly savedIds = signal<ReadonlySet<number>>(new Set());

  toggleSave(id: number): void {
    this.savedIds.update((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  ngOnInit() {
    this.getJobCategory();
  }

  /// New data comment....!
  // Set and Get Methhod done ohk
  searchText = signal('');
  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText.set(input.value);
  }


  // Filter Category only

  categories = computed(() => {
    const jobs = this.jobCategory() ?? [];
    const uniqueNames = Array.from(
      new Set(
        jobs
          .map((j) => j.categoryName?.trim())
          .filter((name): name is string => Boolean(name))
      )
    );
    return ['All', ...uniqueNames];
  });

  activeCategory = signal<string>('All');
  jobCategory: WritableSignal<Ijob[] | undefined> = signal<Ijob[] | undefined>(undefined);
  getJobCategory(): void {
    this.service.getAllJob().subscribe((jobs)=>{
      return this.jobCategory.set(jobs)
    });
  }

  setFilter(category: string): void {
    this.activeCategory.set(category);
  }
}
