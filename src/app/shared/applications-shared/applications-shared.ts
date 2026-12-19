import { Component, input, signal, WritableSignal } from '@angular/core';
import { IGetJobApplicationDto } from '../../services/ICommonInterface';
import { CommonService } from '../../services/common-service';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe, NgClass } from '@angular/common';

@Component({
  imports: [DatePipe, NgClass, MatProgressSpinnerModule, RouterLink],
  selector: 'app-applications-shared',
  styleUrl: './applications-shared.css',
  templateUrl: './applications-shared.html',
})
export class ApplicationsShared {
  mainClass = input<string>('');
  StickyClass = input<string>('');
  mainCardClass = input<string>('');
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
          //  console.log(res);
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
