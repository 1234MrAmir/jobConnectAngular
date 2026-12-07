import { Component, input, output } from '@angular/core';
import { Job } from '../../core/job.model';
import { JobLogoIcon } from '../job-logo/job-logo';

@Component({
  selector: 'app-featured-job-card',
  imports: [JobLogoIcon],
  templateUrl: './featured-job-card.html',
  styleUrl: './featured-job-card.css',
})
export class FeaturedJobCard {
  readonly job = input.required<Job>();
  readonly apply = output<number>();
}
