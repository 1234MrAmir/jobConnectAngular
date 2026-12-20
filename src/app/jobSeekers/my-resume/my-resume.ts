import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { BrandHeader } from '../../shared/brand-header/brand-header';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  imports: [RouterLink, BottomNav, BrandHeader, ReactiveFormsModule, MatProgressSpinnerModule],
  selector: 'app-my-resume',
  styleUrl: './my-resume.css',
  templateUrl: './my-resume.html',
})
export class MyResume {
  isLoading = signal(true);
  isUserId = signal<boolean>(false);
  profile: any = signal<any>('');
  constructor(private service: CommonService, private jwtService: JwtService) { };

  ngOnInit() {
    const userId = this.jwtService.getUserData()?.userId ?? '';
    this.getResume(userId);
  };

  getResume(userId: string) {
    this.isLoading.set(false);
    if (!userId) {
      this.profile.set(null);
      this.isUserId.set(true);
      console.log("Logged Out From View Resume Page");
      return;
    }

    this.isLoading.set(true);
    this.service.getProfileByUserId(userId).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.profile.set(res)
          this.isLoading.set(false);
        }
      },
      error: (err) => {

        this.isLoading.set(false);
        console.log(err?.error?.message);
      }
    })

  }

  // ===========================Resume Update Code======================================= //
  isResumeSheetOpen = false;
  isResumeFormSubmitted = signal(false);
  selectedResumeFile: File | null = null;
  openResumeSheet() {
    this.isResumeSheetOpen = true;
  }
  closeResumeSheet() {
    this.isResumeSheetOpen = false;
  }

  ResumeForm = new FormGroup({
    fileName: new FormControl('', Validators.required),
    fileUrl: new FormControl('', Validators.required)
  });
  get fileName() { return this.ResumeForm.get('fileName') };
  get fileUrl() { return this.ResumeForm.get('fileUrl') };

  onResumeSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    this.selectedResumeFile = file;
  }

  ResumeFormSubmit() {
    this.isResumeFormSubmitted.set(true);
    if (this.ResumeForm.invalid) {
      return
    }

    const id = Number(this.profile()?.candidateProfileId);
    const ResumeFormValue = this.ResumeForm.value;

    const formResumeData = new FormData();
    formResumeData.append('CandidateProfileId', String(id || ''));
    formResumeData.append('FileName', ResumeFormValue.fileName ?? '');

    if (this.selectedResumeFile) {
      formResumeData.append('FileUrl', this.selectedResumeFile, this.selectedResumeFile.name);
    } else if (ResumeFormValue.fileUrl) {
      formResumeData.append('FileUrl', ResumeFormValue.fileUrl);
    }


    this.service.updateResume(id, formResumeData).subscribe({
      next: (res) => {
        if (res) {
          console.log(res);
          this.closeResumeSheet();
          this.ResumeForm.reset();
          window.location.reload();
        }
      },
      error: (err) => {
        console.error("Employment Form error:", err);
      }
    });
  };
  // ===========================Resume Update Code======================================= //
}
