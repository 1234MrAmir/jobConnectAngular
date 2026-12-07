import { Component, input, output } from '@angular/core';
import { Job } from '../../core/job.model';
import { JobLogoIcon } from '../job-logo/job-logo';

@Component({
  selector: 'app-job-card',
  imports: [JobLogoIcon],
  templateUrl: './job-card.html',
  styleUrl: './job-card.css',
})
export class JobCard {
  readonly job = input.required<Job>();
  readonly saved = input(false);
  readonly toggleSave = output<number>();
}
