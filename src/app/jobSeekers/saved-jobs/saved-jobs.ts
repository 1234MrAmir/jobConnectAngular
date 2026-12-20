import { Component, signal, WritableSignal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { ISavedJobGet } from '../../services/ICommonInterface';
import { CommonService } from '../../services/common-service';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router, RouterLink } from '@angular/router';
import { JwtService } from '../../services/jwt-service';

@Component({
  imports: [BottomNav, BrandHeader, MatProgressSpinnerModule, RouterLink],
  selector: 'app-saved-jobs',
  styleUrl: './saved-jobs.css',
  templateUrl: './saved-jobs.html',
})
export class SavedJobs {
  //===================== Fetch All Saved Jobs ============================//
  isLoggedIn = signal<boolean>(true);
  loading = signal(true);
  saveJobs: WritableSignal<ISavedJobGet[]> = signal<ISavedJobGet[]>([]);
  constructor(private service: CommonService, private router: Router, private jwtService: JwtService) { }
  candidateProfileId = signal<number>(0);

  ngOnInit() {
    const UId = Number(this.jwtService.getUserData()?.userId);
    if (!UId) {
      this.loading.set(false);
      this.isLoggedIn.set(false);
      console.log("User Not Logged in From the Saved Job Component");
      return
    }
  

    this.service.candidateProfile(UId).subscribe({
      next: (res) => {
        if (res) {
          this.candidateProfileId.set(Number(res?.candidateProfileId));
          // console.log(res);
          this.savedJobsGet(this.candidateProfileId());
        } else {
          this.loading.set(false);
        }
      },
      error: (err) => {
        console.log(err);
        this.loading.set(false);
      }
    });
  }
  savedJobsGet(candidateProfileId: Number) {
    this.loading.set(true);
    this.service.getSavedJobs(candidateProfileId).subscribe({
      next: (res) => {
        if (res) {
          this.saveJobs.set(res ?? []);
          this.loading.set(false);
        }
      },
      error: (err) => {
        if (err) {
          console.log(err?.error?.message);
          this.loading.set(false);
          return
        }
      }
    });
  }

  //====================== Delete Saved Jobs by selected ID ================================//
  toast = signal<string | null>(null);
  removeSavedJob(jobId: number) {
    this.service.deleteSavedJobs(jobId).subscribe({
      next: (res) => {
        if (res) {
          this.toast.set(res?.message ?? 'Saved job removed successfully');
          // console.log(res?.message);
        }
      },
      error: (err) => {
        // console.log(err?.error?.message);
        this.toast.set(err?.error?.message ?? 'Something went wrong');
      }
    })
  }

  // Get Details By Id
  // Nabigate the another page by the id
  FindJobDetails(id: number) {
    this.router.navigate([`job-details/${id}`])
  }
}