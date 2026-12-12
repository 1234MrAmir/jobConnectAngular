import { Routes } from '@angular/router';
import { Home } from './jobSeekers/home/home';
import { JobListing } from './jobSeekers/job-listing/job-listing';
import { JobDetails } from './jobSeekers/job-details/job-details';
import { Registration } from './jobSeekers/registration/registration';
import { VerifyEmailOtp } from './jobSeekers/verify-email-otp/verify-email-otp';
import { Login } from './jobSeekers/login/login';
import { MyProfile } from './jobSeekers/my-profile/my-profile';
import { RegistrationSuccessfully } from './jobSeekers/registration-successfully/registration-successfully';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'job-list', component: JobListing },
  { path: 'job-details/:id', component: JobDetails },
  { path: 'registration', component: Registration },
  { path: 'verify-email-otp', component: VerifyEmailOtp },
  { path: 'login', component: Login },
  { path: 'profile', component: MyProfile },
  { path: 'registration-successfully', component: RegistrationSuccessfully }
];
