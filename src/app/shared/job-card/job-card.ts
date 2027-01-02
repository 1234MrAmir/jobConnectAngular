import { Component, computed, input, output, signal, WritableSignal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { CandidateProfile, Ijob, ISavedJobPost } from '../../services/ICommonInterface';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { JwtService } from '../../services/jwt-service';

@Component({
  selector: 'app-job-card',
  imports: [MatProgressSpinnerModule],
  templateUrl: './job-card.html',
  styleUrl: './job-card.css',
})
export class JobCard {
  //================================= Notificataions Bar  ======================================//
  toast = signal<string | null>(null);

  showToast(msg: string) {
    this.toast.set(msg);
    setTimeout(() => this.toast.set(null), 5000);
  }

  //================================= Job Saving  ======================================//
  readonly toggleSave = output<number>();
  readonly saved = input(false);
  private readonly savedIds = signal<number[]>([]);


  candidateProfile: WritableSignal<CandidateProfile | undefined> = signal<CandidateProfile | undefined>(undefined);


  isSaved(id: number): boolean {
    return this.savedIds().includes(id);
  }

  constructor(private service: CommonService, private router: Router, private jwtService: JwtService) { }

  ngOnInit() {
    this.getJobs();
    this.getCandidateProfileId();

  }
  getPhotoUrl(url?: string | null): string {
    if (!url) return '';
    if (url.startsWith('data:') || url.startsWith('blob:')) return url;
    return url.replace(/^https?:\/\/find-job\.runasp\.net/i, '');
  }

  // Get Candidate profle Id
  getCandidateProfileId() {
    const userId = Number(this.jwtService.getUserData()?.userId);
    if (!userId) {
      console.log('User not logged in From JobsComponent');
      return;
    }
    this.service.candidateProfile(userId).subscribe({
      next: (res) => {
        if (res) {
          this.candidateProfile.set(res)
        }
      },
      error: (err) => {
        console.log(err?.error?.message);
      }
    })
  }

  // Job Saving Function
  jobSave(id: number) {
    const userId = Number(this.jwtService.getUserData()?.userId);
    if (!userId) {
      this.toast.set('Login the profile');
      return;
    }
    this.savedIds.update(ids => (ids.includes(id) ? ids : [...ids, id]));
    this.toggleSave.emit(id);
    // this.savedIds.update(ids =>
    //   ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]
    // );

    const payload: ISavedJobPost = {
      candidateProfileId: Number(this.candidateProfile()?.candidateProfileId),
      jobId: id
    };

    this.service.savedJobs(payload).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);  
          this.toast.set(res?.message ?? 'Job has been saved successfully !!!');
        }
      },
      error: (err) => {
        this.toast.set(err?.error?.message ?? 'Something went wrong');
      }
    });
  }

  //===============================Getting all Jobs========================================//
  readonly serchQuery = input('');
  readonly selectedCategory = input('All');
  private allJobs: WritableSignal<Ijob[] | undefined> = signal<Ijob[] | undefined>(undefined);

  getJobs() {
    return this.service.getAllJob().subscribe((data) => {
      return this.allJobs.set(data);
    });
  }


  getJob = computed(() => {
    const jobs = this.allJobs();
    const query = this.serchQuery().trim().toLowerCase();
    const category = this.selectedCategory().trim().toLowerCase();

    if (!jobs) {
      return undefined;
    }
    // Pehle category name wise filter
    const categoryFiltered =
      !category || category === 'all'
        ? jobs
        : jobs.filter((job) => job.categoryName?.trim().toLowerCase() === category);

    // Phir existing search query filter
    if (!query) {
      return categoryFiltered;
    }

    return categoryFiltered.filter(
      (job) =>
        job.jobTitle?.toLowerCase().includes(query) ||
        job.companyName?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query) ||
        job.jobType?.toLowerCase().includes(query)
    );
  });

  // Nabigate the another page by the id
  FindJobDetails(id: number) {
    this.router.navigate([`job-details/${id}`])
  }

}
