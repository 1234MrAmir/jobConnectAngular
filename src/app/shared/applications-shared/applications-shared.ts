import { Component, input, signal, WritableSignal } from '@angular/core';
import { IGetJobApplicationDto } from '../../services/ICommonInterface';
import { CommonService } from '../../services/common-service';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe, NgClass } from '@angular/common';
import { JwtService } from '../../services/jwt-service';

@Component({
  imports: [DatePipe, NgClass, MatProgressSpinnerModule, RouterLink],
  selector: 'app-applications-shared',
  styleUrl: './applications-shared.css',
  templateUrl: './applications-shared.html',
})
export class ApplicationsShared {
  isLoggedIn = signal<boolean>(true);
  candidateProfileId = signal<number>(0);
  mainClass = input<string>('');
  mainLogin = input<string>('');
  StickyClass = input<string>('');
  mainCardClass = input<string>('');
  isLoading = signal(false);
  applications: WritableSignal<IGetJobApplicationDto[]> = signal<IGetJobApplicationDto[]>([])
  constructor(private service: CommonService, private router: Router, private jwtService:JwtService) { };

  ngOnInit() {
    const UId = Number(this.jwtService.getUserData()?.userId);
    if (!UId) {
      this.isLoggedIn.set(false);
      console.log("User Not Logged in From the Saved Job Component");
      return
    } 
    this.service.candidateProfile(UId).subscribe({
      next: (res) => {
        if (res) {
          this.candidateProfileId.set(Number(res?.candidateProfileId));
          // console.log(res);
          this.getJobApplicataions(this.candidateProfileId());
        } 
      },
      error: (err) => {
        console.log(err);
      }
    });
    // this.getJobApplicataions();
  };

  getJobApplicataions(candidateProfileId:Number) {
    this.isLoading.set(true);
    this.service.getJobApplications(candidateProfileId).pipe(finalize(() => this.isLoading.set(false))).subscribe({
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
