import { Component, signal, WritableSignal } from '@angular/core';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { CommonService } from '../../services/common-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CandidateProfile, IJobApplicationDto, IjobDetails } from '../../services/ICommonInterface';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JwtService } from '../../services/jwt-service';

@Component({
  imports: [SidebarButton, MatProgressSpinnerModule, RouterLink, DatePipe, ReactiveFormsModule],
  selector: 'app-job-details',
  styleUrl: './job-details.css',
  templateUrl: './job-details.html',
})
export class JobDetails {
  constructor(private service: CommonService, private activeRouter: ActivatedRoute, private jwtService: JwtService) { }
  jobId = 0;
  jobObj: WritableSignal<IjobDetails | undefined> = signal<IjobDetails | undefined>(undefined);
  profile: WritableSignal<CandidateProfile | undefined> = signal<CandidateProfile | undefined>(undefined);

  ngOnInit() {
    this.jobId = Number(this.activeRouter.snapshot.paramMap.get('id'));
    this.get_Job_Details();
    this.getProfile();
  }

  get_Job_Details() {
    this.service.getJobDetails(this.jobId).subscribe((data) => {
      return this.jobObj.set(data);
    })
  }
  getPhotoUrl(url?: string | null): string {
    if (!url) return '';
    if (url.startsWith('data:') || url.startsWith('blob:')) return url;
    return url.replace(/^https?:\/\/find-job\.runasp\.net/i, '');
  }

  // JItne days phle job upload ki gyh usko nikalne ka treeka
  getDaysAgo(createdAt?: string | Date | null): string {
    if (!createdAt) return '';

    const createdDate = new Date(createdAt);
    if (Number.isNaN(createdDate.getTime())) return '';

    const now = new Date();
    const diffMs = now.getTime() - createdDate.getTime();

    // Agar future date aa jaye toh 0d ago
    if (diffMs <= 0) return '0d ago';

    const msInDay = 1000 * 60 * 60 * 24;
    const days = Math.floor(diffMs / msInDay);

    return `${days}d ago`;
  }


  //================ CoverLetter Form and Job Applicataions Apply ===================//
  isCoverLetterSheetOpen = false;
  isCoverLetterFormSubmitted = signal(false);
  toast = signal<string | null>(null);
  serverResponseToast = signal<string | null>(null);
  openCoverLetterSheet() {
    this.isCoverLetterSheetOpen = true;
  }
  closeCoverLetterSheet() {
    this.isCoverLetterSheetOpen = false;
  }
  CoverLetterForm = new FormGroup({
    coverName: new FormControl('', Validators.required),
  });

  get coverName() { return this.CoverLetterForm.get('coverName') };

  // User Id and Candidate Profile Id Functionn
  getProfile() {
    // Fetching User ID
    const UserId = this.jwtService.getUserData()?.userId;
    if (!UserId) {
      this.toast.set('Please log in before applying this job.');
      console.log("LogOUT From Job Details Component");
      return
    }
    // Fetching Candidate Profile ID and Resumr ID
    this.service.getProfileByUserId(UserId).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.profile.set(res);
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  // Job Applicataion Submit Form
  CoverLetterFormSubmit() {
    const UserId = this.jwtService.getUserData()?.userId;
    if (!UserId) {
      this.toast.set('Please log in before applying this job.');
      return;
    }
    const hasResume = (this.profile()?.candidateResumes?.length ?? 0) > 0;
    if (!hasResume) {
      this.toast.set('Please upload your resume to apply for jobs or manage your applications.');
      return;
    }
    this.isCoverLetterFormSubmitted.set(true);
    if (this.CoverLetterForm.invalid) {
      return
    }

    const CoverLetterFormValue = this.CoverLetterForm.value;
    const jobApplicationaPayload: IJobApplicationDto = {
      jobId: Number(this.jobId),
      candidateProfileId: Number(this.profile()?.candidateProfileId),
      // resumeId: this.profile()?.candidateResumes?.[0]?.isDefault != null
      //   ? Number(this.profile()!.candidateResumes![0].resumeId)
      //   : null,
      resumeId: Number(this.profile()?.candidateResumes?.[0]?.resumeId),
      UserId: Number(this.profile()?.userId),
      coverLetter: CoverLetterFormValue.coverName ?? ''
    };

    if (
      !jobApplicationaPayload.candidateProfileId ||
      Number.isNaN(jobApplicationaPayload.candidateProfileId) ||
      Number.isNaN(jobApplicationaPayload.resumeId || !jobApplicationaPayload.UserId)
    ) {
      this.toast.set("Login Your Profile to apply the job");
      return;
    }


    this.service.jobApplications(jobApplicationaPayload).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.closeCoverLetterSheet();
          this.CoverLetterForm.reset();
          this.serverResponseToast.set(res.message ?? '');
        }
      },
      error: (err) => {
        console.error("Employment Form error:", err);
        this.toast.set(err?.error?.message);
      }
    });
  };
}
