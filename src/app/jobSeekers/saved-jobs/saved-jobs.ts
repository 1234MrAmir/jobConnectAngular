import { Component, signal, WritableSignal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { ISavedJobGet } from '../../services/ICommonInterface';
import { CommonService } from '../../services/common-service';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BottomNav, BrandHeader, MatProgressSpinnerModule, RouterLink],
  selector: 'app-saved-jobs',
  styleUrl: './saved-jobs.css',
  templateUrl: './saved-jobs.html',
})
export class SavedJobs {
  //===================== Fetch All Saved Jobs ============================//
  loading = signal(true);
  saveJobs: WritableSignal<ISavedJobGet[]> = signal<ISavedJobGet[]>([]);
  constructor(private service: CommonService) { }

  ngOnInit() {
    this.savedJobsGet();
  }
  savedJobsGet() {
    this.loading.set(true);
    this.service.getSavedJobs().subscribe({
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
        }
      }
    });
  }

  //====================== Delete Saved Jobs by selected ID ================================//
  toast = signal<string | null >(null);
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
}