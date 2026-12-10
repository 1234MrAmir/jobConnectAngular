import { Routes } from '@angular/router';
import { Home } from './jobSeekers/home/home';
import { JobListing } from './jobSeekers/job-listing/job-listing';
import { JobDetails } from './jobSeekers/job-details/job-details';

export const routes: Routes = [

  { path: '', component: Home },
  { path: 'job-list', component: JobListing },
  { path: 'job-details/:id', component: JobDetails }
];
