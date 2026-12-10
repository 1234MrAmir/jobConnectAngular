import { Component, signal, WritableSignal } from '@angular/core';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { CommonService } from '../../services/common-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IjobDetails } from '../../services/ICommonInterface';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe } from '@angular/common';

@Component({
  imports: [SidebarButton, MatProgressSpinnerModule, RouterLink, DatePipe],
  selector: 'app-job-details',
  styleUrl: './job-details.css',
  templateUrl: './job-details.html',
})
export class JobDetails {
  constructor(private service: CommonService, private activeRouter: ActivatedRoute) { }
  jobId = 0;
  jobObj: WritableSignal<IjobDetails | undefined> = signal<IjobDetails | undefined>(undefined);

  ngOnInit() {
    this.jobId = Number(this.activeRouter.snapshot.paramMap.get('id'));
    this.get_Job_Details();
  }

  get_Job_Details() {
    this.service.getJobDetails(this.jobId).subscribe((data) => {
      return this.jobObj.set(data);
    })
  }

  // JItne days phle job upload ki gyh usko nikalne ka treeka
  getDaysAgo(createdAt?: string | Date | null): string {
    if (!createdAt) return '';

    const createdDate = new Date(createdAt);
    if (Number.isNaN(createdDate.getTime())) return '';

    const now = new Date();
    const diffMs = now.getTime() - createdDate.getTime();

    // Agar future date aa jaye toh 0d ago
    if (diffMs <= 0) return '0d ago';

    const msInDay = 1000 * 60 * 60 * 24;
    const days = Math.floor(diffMs / msInDay);

    return `${days}d ago`;
  }
}
