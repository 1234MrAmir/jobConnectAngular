import { Component, computed, input, signal, WritableSignal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { Ijob } from '../../services/ICommonInterface';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-featured-job-card',
  imports: [MatProgressSpinnerModule],
  templateUrl: './featured-job-card.html',
  styleUrl: './featured-job-card.css',
})
export class FeaturedJobCard {

  readonly serchQuery = input('');
  private allJobs: WritableSignal<Ijob[] | undefined> = signal<Ijob[] | undefined>(undefined);
  constructor(private service: CommonService, private router: Router) { }

  ngOnInit() {
    this.getJobs();
  }
getPhotoUrl(url?: string | null): string {
    if (!url) return '';
    if (url.startsWith('data:') || url.startsWith('blob:')) return url;
    return url.replace(/^https?:\/\/find-job\.runasp\.net/i, '');
  }
  getJob = computed(() => {

    const jobs = this.allJobs();
    const query = this.serchQuery().trim().toLowerCase();
    if (!jobs) {
      return undefined
    }
    if (!query) {
      return jobs;
    }

    return jobs.filter(
      (job) =>
        job.jobTitle?.toLowerCase().includes(query) ||
        job.companyName?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query) ||
        job.jobType?.toLowerCase().includes(query)
    );
  });


  // Nabigate the another page by the id
  FindJobDetails(id: number) {
    this.router.navigate([`job-details/${id}`])
  }
  getJobs() {
    return this.service.getAllJob().subscribe((data) => {
      return this.allJobs.set(data);
    })
  }
}
