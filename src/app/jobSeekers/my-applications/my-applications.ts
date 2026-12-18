import { Component, signal, WritableSignal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { CommonService } from '../../services/common-service';
import { IGetJobApplicationDto } from '../../services/ICommonInterface';
import { DatePipe } from '@angular/common';
import { finalize } from 'rxjs';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  imports: [RouterLink, BottomNav, DatePipe, BrandHeader, MatProgressSpinnerModule],
  selector: 'app-my-applications',
  styleUrl: './my-applications.css',
  templateUrl: './my-applications.html',
})
export class MyApplications {
  isLoading = signal(false);
  applications: WritableSignal<IGetJobApplicationDto[]> = signal<IGetJobApplicationDto[]>([])
  constructor(private service: CommonService, private router: Router) { };

  ngOnInit() {
    this.getJobApplicataions();
  };

  getJobApplicataions() {
    this.isLoading.set(true);
    this.service.getJobApplications().pipe(finalize(() => this.isLoading.set(false))).subscribe({
      next: (res) => {
        if (res) {
          this.applications.set(res);
          console.log(res);
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        console.log(err?.error?.message);
      }
    })
  }

  // Applications Status Chheck
  applicationStatus(jobId: Number) {
    this.router.navigate([`application-details/${jobId}`])
  }
}
