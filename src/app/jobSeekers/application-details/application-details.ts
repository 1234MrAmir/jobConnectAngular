import { Component, signal, WritableSignal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonService } from '../../services/common-service';
import { IGetApplicationHistoryDto } from '../../services/ICommonInterface';
import { finalize } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe } from '@angular/common';

@Component({
  imports: [BottomNav, RouterLink, MatProgressSpinnerModule, DatePipe],
  selector: 'app-application-details',
  styleUrl: './application-details.css',
  templateUrl: './application-details.html',
})
export class ApplicationDetails {
isLoading = signal(false);
  jobApplication = signal<IGetApplicationHistoryDto | undefined>(undefined)
  job_Id = signal(0);

  constructor(private service: CommonService, private activeRouter: ActivatedRoute) { };

  ngOnInit() {
    const jobId = Number(this.activeRouter.snapshot.paramMap.get('jobId'));
    this.job_Id.set(jobId)
    this.fetchApplicationHistory(this.job_Id())
  };

  fetchApplicationHistory(job_Id : Number) {
    this.isLoading.set(true);
    this.service.getApplicationHistory(job_Id).pipe(finalize(() => this.isLoading.set(false))).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.jobApplication.set(res[0]);
        }
      },
      error: (err) => {
        console.log(err?.error?.message);
      }
    });
  }
}
