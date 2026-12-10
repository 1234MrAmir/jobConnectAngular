import { Component, computed, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { JobCard } from '../../shared/job-card/job-card';
import { CommonService } from '../../services/common-service';
import { IjobCategory } from '../../services/ICommonInterface';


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



  ngOnInit() {
    this.FindJobCategory();
  }

  /// New data comment....!
  // Set and Get Methhod done ohk
  searchText = signal('');
  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchText.set(input.value);
  }


  // Job Category
  jobCategory: WritableSignal<(string | IjobCategory)[] | undefined> =
    signal<(string | IjobCategory)[] | undefined>(undefined);

  FindJobCategory() {
    this.service.getJobCategory().subscribe((data) => {
      return this.jobCategory.set(["All", ...data]);
    })
  }



  // Filter Selected Branch
  selectedCategory = signal<string>('All');

  onCategoryClick(category: string | IjobCategory): void {
    const name = typeof category === 'string' ? category : category.categoryName;
    this.selectedCategory.set(name || 'All');
  }
}
