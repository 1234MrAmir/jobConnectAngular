import { Component, computed, input, output, signal, WritableSignal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { Ijob } from '../../services/ICommonInterface';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-job-card',
  imports: [MatProgressSpinnerModule],
  templateUrl: './job-card.html',
  styleUrl: './job-card.css',
})
export class JobCard {
  readonly toggleSave = output<number>();
  readonly saved = input(false);

  // readonly serchQuery = input('');



  // private allJobs: WritableSignal<Ijob[] | undefined> = signal<Ijob[] | undefined>(undefined);

  // constructor(private service: CommonService) { }

  // ngOnInit() {
  //   this.getJobs();
  // }

  // getJob = computed(() => {

  //   const jobs = this.allJobs();
  //   const query = this.serchQuery().trim().toLowerCase();
  //   if (!jobs) {
  //     return undefined
  //   }
  //   if (!query) {
  //     return jobs;
  //   }

  //   return jobs.filter(
  //     (job) =>
  //       job.jobTitle?.toLowerCase().includes(query) ||
  //       job.companyName?.toLowerCase().includes(query) ||
  //       job.location?.toLowerCase().includes(query) ||
  //       job.jobType?.toLowerCase().includes(query)
  //   );
  // });

  // getJobs() {
  //   return this.service.getAllJob().subscribe((data) => {
  //     return this.allJobs.set(data);
  //   })
  // }

  readonly serchQuery = input('');
  readonly selectedCategory = input('All');

  private allJobs: WritableSignal<Ijob[] | undefined> = signal<Ijob[] | undefined>(undefined);

  constructor(private service: CommonService, private router: Router) { }

  ngOnInit() {
    this.getJobs();
  }
  getJobs() {
    return this.service.getAllJob().subscribe((data) => {
      return this.allJobs.set(data);
    });
  }

  getJob = computed(() => {
    const jobs = this.allJobs();
    const query = this.serchQuery().trim().toLowerCase();
    const category = this.selectedCategory().trim().toLowerCase();

    if (!jobs) {
      return undefined;
    }

    // Pehle category name wise filter
    const categoryFiltered =
      !category || category === 'all'
        ? jobs
        : jobs.filter((job) => job.categoryName?.trim().toLowerCase() === category);

    // Phir existing search query filter
    if (!query) {
      return categoryFiltered;
    }

    return categoryFiltered.filter(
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

}
