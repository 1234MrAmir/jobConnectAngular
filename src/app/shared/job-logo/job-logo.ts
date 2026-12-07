import { Component, input } from '@angular/core';
import { JobLogo } from '../../core/job.model';

@Component({
  selector: 'app-job-logo',
  templateUrl: './job-logo.html',
  styleUrl: './job-logo.css',
})
export class JobLogoIcon {
  readonly logo = input.required<JobLogo>();
  readonly size = input(52);
}
