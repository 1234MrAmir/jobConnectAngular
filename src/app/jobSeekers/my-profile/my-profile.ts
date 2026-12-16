import { Component, computed, signal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CandidateEducation, CandidateExperience, CandidateJobPreference, CandidateProfile } from '../../services/ICommonInterface';
import { RouterLink } from '@angular/router';
import { IsLoading } from '../../shared/is-loading/is-loading';

@Component({
  imports: [BottomNav, SidebarButton, ReactiveFormsModule, IsLoading, RouterLink],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile {
  profile = signal<CandidateProfile | undefined>(undefined);
  uName = '';
  isLoadingProfile = signal(false);
  isNotLoggedIn = signal(false);

  hasProfile = computed(() => {
    const p = this.profile();
    return Boolean(p && Number(p.candidateProfileId) > 0);
  });

  constructor(private service: CommonService, private jwtService: JwtService) { };
  ngOnInit() {
    let id = this.jwtService.getUserData()?.userId ?? '';
    let userName = this.jwtService.getUserData()?.username ?? '';
    this.uName = userName;
    if (!id) {
      this.isNotLoggedIn.set(true);
      return;
    }

    this.isNotLoggedIn.set(false);
    this.userProfile(id);
  }

  // Find User Details
  userProfile(id: string) {
    this.isLoadingProfile.set(true);
    this.service.getProfileByUserId(id).subscribe({
      next: (res) => {
        this.isLoadingProfile.set(false);
        // console.log(res);
        // this.profile = res;        
        this.profile.set(res)
      },
     error: (err) => {
      this.isLoadingProfile.set(false);
      if (err?.status === 404) {
        this.profile.set(undefined);
      }
      console.error(err);
    }
    });
  }

  // Basic Details/ Profile Summary/ Personal Details
  isProfileSheetOpen = signal(false);
  isSubmitted = false;
  openProfileSheet() {
    this.isProfileSheetOpen.set(true);
  }
  closeProfileSheet() {
    this.isProfileSheetOpen.set(false);
  }

  ValidateProfile = new FormGroup({
    profilePhoto: new FormControl('', [Validators.required]),
    mobileNumber: new FormControl('', [Validators.required, Validators.minLength(10)]),
    dateOfBirth: new FormControl('', [Validators.required]),
    gender: new FormControl('', [Validators.required]),
    country: new FormControl('', [Validators.required]),
    state: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
    address: new FormControl('', [Validators.required]),
    jobTitle: new FormControl('', [Validators.required]),
    summary: new FormControl('', [Validators.required]),
    totalExperience: new FormControl('', [Validators.required]),
  });

  get profilePhoto() {
    return this.ValidateProfile.get('profilePhoto');
  }

  get mobileNumber() {
    return this.ValidateProfile.get('mobileNumber');
  }

  get dateOfBirth() {
    return this.ValidateProfile.get('dateOfBirth');
  }

  get gender() {
    return this.ValidateProfile.get('gender');
  }

  get country() {
    return this.ValidateProfile.get('country');
  }

  get state() {
    return this.ValidateProfile.get('state');
  }

  get city() {
    return this.ValidateProfile.get('city');
  }

  get address() {
    return this.ValidateProfile.get('address');
  }

  get jobTitle() {
    return this.ValidateProfile.get('jobTitle');
  }

  get summary() {
    return this.ValidateProfile.get('summary');
  }

  get totalExperience() {
    return this.ValidateProfile.get('totalExperience');
  }

  // Image Upload Code
  selectedPhotoFile: File | null = null;
  isSaving = signal(false);

  onPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedPhotoFile = input.files[0];
      // Validators.required('profilePhoto') pass karne ke liye file name set kar do
      this.ValidateProfile.patchValue({ profilePhoto: this.selectedPhotoFile.name });
    }
  }

  getPhotoUrl(url?: string | null): string {
    if (!url) return '';
    if (url.startsWith('data:') || url.startsWith('blob:')) return url;
    return url.replace(/^https?:\/\/find-job\.runasp\.net/i, '');
  }

  saveProfile() {
    this.isSubmitted = true;
    if (this.ValidateProfile.invalid) {
      return;
    }
    this.isSaving.set(true);

    const Value = this.ValidateProfile.value;
    const id = Number(this.profile()?.candidateProfileId);
    const userId = Number(this.profile()?.userId ?? this.jwtService.getUserData()?.userId ?? '');

    const formData = new FormData();
    formData.append('CandidateProfileId', String(id || ''));
    formData.append('UserId', String(userId || ''));
    formData.append('MobileNumber', Value.mobileNumber ?? '');
    formData.append('DateOfBirth', Value.dateOfBirth ?? '');
    formData.append('Gender', Value.gender ?? '');
    formData.append('Country', Value.country ?? '');
    formData.append('State', Value.state ?? '');
    formData.append('City', Value.city ?? '');
    formData.append('Address', Value.address ?? '');
    formData.append('JobTitle', Value.jobTitle ?? '');
    formData.append('Summary', Value.summary ?? '');
    formData.append('TotalExperience', String(Number(Value.totalExperience) || 0));

    if (this.selectedPhotoFile) {
      formData.append('ProfilePhoto', this.selectedPhotoFile, this.selectedPhotoFile.name);
    }

    this.service.updateProfile(id, formData).subscribe({
      next: (res) => {
        if (res) {
          this.isSaving.set(false);
          this.closeProfileSheet();
          this.ValidateProfile.reset();
          this.selectedPhotoFile = null;
          this.userProfile(String(userId)); // Updated profile & photo refresh karne ke liye
          // console.log(res);
          window.location.reload();
        } else {
          console.log('Server Error');
        }
      },
      error: (err) => {
        console.error('Update profile error:', err);
      },
    });
  }




  // Your career preferences Form
  isPreferenceSheetOpen = false;
  openPreferenceSheet() {
    this.isPreferenceSheetOpen = true;
  }
  closePreferenceSheet() {
    this.isPreferenceSheetOpen = false;
  }
  isJobExperienceForm = signal(false);
  JobExperienceForm = new FormGroup({
    preferredJobRole: new FormControl('', [Validators.required]),
    preferredLocation: new FormControl('', [Validators.required]),
    jobType: new FormControl('', [Validators.required]),
    expectedSalary: new FormControl('', [Validators.required]),
    workMode: new FormControl('', [Validators.required]),
  });

  get preferredJobRole() { return this.JobExperienceForm.get('preferredJobRole') }
  get preferredLocation() { return this.JobExperienceForm.get('preferredLocation') }
  get jobType() { return this.JobExperienceForm.get('jobType') }
  get expectedSalary() { return this.JobExperienceForm.get('expectedSalary') }
  get workMode() { return this.JobExperienceForm.get('workMode') }

  JobExperienceFormSubmit() {
    this.isJobExperienceForm.set(true);
    if (this.JobExperienceForm.invalid) {
      return
    }
    const id = Number(this.profile()?.candidateProfileId);
    const jobFormValue = this.JobExperienceForm.value;
    const jobData: CandidateJobPreference = {
      candidateProfileId: id,
      preferredJobRole: jobFormValue.preferredJobRole ?? '',
      preferredLocation: jobFormValue.preferredLocation ?? '',
      jobType: jobFormValue.jobType ?? '',
      expectedSalary: jobFormValue.expectedSalary ?? '',
      workMode: jobFormValue.workMode ?? ''
    };

    this.service.jobPreferences(jobData).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.closePreferenceSheet();
          this.JobExperienceForm.reset();
          window.location.reload();
        }
      },
      error: (err) => {
        console.error("Job preferences error:", err);
      }
    })
  };

  // Education Form
  isEducationSheetOpen = false;
  openEducationSheet() {
    this.isEducationSheetOpen = true;
  }
  closeEducationSheet() {
    this.isEducationSheetOpen = false;
  }
  isSubmittedEducationForm = signal(false);
  EducataionForm = new FormGroup({
    qualification: new FormControl('', [Validators.required]),
    course: new FormControl('', [Validators.required]),
    institution: new FormControl('', [Validators.required]),
    startYear: new FormControl('', [Validators.required]),
    passingYear: new FormControl('', [Validators.required]),
  })


  get qualification() { return this.EducataionForm.get('qualification') }
  get course() { return this.EducataionForm.get('course') }
  get institution() { return this.EducataionForm.get('institution') }
  get startYear() { return this.EducataionForm.get('startYear') }
  get passingYear() { return this.EducataionForm.get('passingYear') }


  EducataionFormSubmit() {
    this.isSubmittedEducationForm.set(true)
    if (this.EducataionForm.invalid) {
      return;
    }

    const id = Number(this.profile()?.candidateProfileId);
    const EducataionFormValue = this.EducataionForm.value;
    const educationData: CandidateEducation = {
      candidateProfileId: id,
      qualification: EducataionFormValue.qualification ?? '',
      course: EducataionFormValue.course ?? '',
      institution: EducataionFormValue.institution ?? '',
      startYear: Number(EducataionFormValue.startYear ?? ''),
      passingYear: Number(EducataionFormValue.passingYear ?? '')
    };

    this.service.candidateEducation(educationData).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.closeEducationSheet();
          this.EducataionForm.reset();
          window.location.reload();
        }
      },
      error: (err) => {
        console.error("Job preferences error:", err);
      }
    });

  }


  // Employment Form
  isEmploymentSheetOpen = false;
  isSubmittedEmploymentForm = signal(false);
  openEmploymentSheet() {
    this.isEmploymentSheetOpen = true;
  }
  closeEmploymentSheet() {
    this.isEmploymentSheetOpen = false;
  }

  employmentForm = new FormGroup({
    companyName: new FormControl('', [Validators.required]),
    jobTitles: new FormControl('', [Validators.required]),
    startDate: new FormControl('', [Validators.required]),
    endDate: new FormControl('', [Validators.required]),
    currentlyWorking: new FormControl(''),
    description: new FormControl('', [Validators.required]),
  });

  get companyName() { return this.employmentForm.get('companyName') };
  get jobTitles() { return this.employmentForm.get('jobTitles') };
  get startDate() { return this.employmentForm.get('startDate') };
  get endDate() { return this.employmentForm.get('endDate') };
  get currentlyWorking() { return this.employmentForm.get('currentlyWorking') }
  get description() { return this.employmentForm.get('description') }

  employmentFormSubmit() {
    this.isSubmittedEmploymentForm.set(true)
    if (this.employmentForm.invalid) {
      return;
    }

    const id = Number(this.profile()?.candidateProfileId);
    const employmentFormValue = this.employmentForm.value;

    const candidateEmployment: CandidateExperience = {
      candidateProfileId: id,
      companyName: employmentFormValue.companyName ?? '',
      jobTitle: employmentFormValue.jobTitles ?? '',
      startDate: employmentFormValue.startDate ?? '',
      endDate: employmentFormValue.endDate ?? '',
      currentlyWorking: Boolean(employmentFormValue.currentlyWorking),
      description: employmentFormValue.description
    };
    this.service.candidateEmployment(candidateEmployment).subscribe({
      next: (res) => {
        if (res) {
          console.log(res);
          this.closeEmploymentSheet();
          this.employmentForm.reset();
          window.location.reload();
        }
      },
      error: (err) => {
        console.error("Employment Form error:", err);
      }
    });

  };


  //===========================Key Skills=======================================//
  isSkillsSheetOpen = false;
  skillsList: string[] = [];
  isSkillsFormSubmitted = signal(false);

  SkillsForm = new FormGroup({
    skillName: new FormControl('')
  });

  get skillName() {
    return this.SkillsForm.get('skillName');
  }

  openSkillsSheet() {
    this.isSkillsSheetOpen = true;
  }

  closeSkillsSheet() {
    this.isSkillsSheetOpen = false;
    this.isSkillsFormSubmitted.set(false);
    this.SkillsForm.reset();
    this.skillsList = [];
  }

  addSkill() {
    const rawValue = String(this.skillName?.value ?? '').trim();
    if (!rawValue) {
      this.skillName?.markAsTouched();
      return;
    }

    // Agar user comma separated skills likhe (e.g. "Angular, C#, SQL") toh sab add ho jayengi
    const items = rawValue
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    for (const item of items) {
      const exists = this.skillsList.some((s) => s.toLowerCase() === item.toLowerCase());
      if (!exists) {
        this.skillsList.push(item);
      }
    }

    this.SkillsForm.patchValue({ skillName: '' });
    this.skillName?.markAsPristine();
    this.skillName?.markAsUntouched();
  }

  removeSkill(index: number) {
    this.skillsList.splice(index, 1);
  }

  SkillsFormSubmit() {
    this.isSkillsFormSubmitted.set(true);

    // Agar input mein kuch likha hai aur + Add dabana bhool gaye toh pehle add kar lo
    const pendingInput = String(this.skillName?.value ?? '').trim();
    if (pendingInput) {
      this.addSkill();
    }

    // Final submit tabhi roko jab skillsList bilkul khaali ho
    if (this.skillsList.length === 0) {
      this.skillName?.setValidators([Validators.required]);
      this.skillName?.updateValueAndValidity();
      return;
    }

    this.skillName?.clearValidators();
    this.skillName?.updateValueAndValidity();

    const id = Number(this.profile()?.candidateProfileId);
    const userId = String(this.profile()?.userId ?? this.jwtService.getUserData()?.userId ?? '');

    const payload = {
      candidateProfileId: id,
      skills: this.skillsList
    };

    this.service.addSkills(payload).subscribe({
      next: (res) => {
        console.log('Skills saved:', res);
        this.closeSkillsSheet();
        if (userId) {
          this.userProfile(userId); // Profile refresh taaki nayi skills turant dikhen
        }
      },
      error: (err) => {
        console.error('Error saving skills:', err);
      }
    });
  }
  //===========================Key Skills=======================================//

  // Resume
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

    // const candidateResume: CandidateResume = {
    //   candidateProfileId: id,
    //   fileName: ResumeFormValue.fileName ?? '',
    //   fileUrl: ResumeFormValue.fileUrl ?? '',
    // };
    this.service.uploadResume(formResumeData).subscribe({
      next: (res) => {
        if (res) {
          console.log(res);
          this.closeResumeSheet();
          this.ResumeForm.reset();
          window.location.reload();
          // window.location.reload();
        }
      },
      error: (err) => {
        console.error("Employment Form error:", err);
      }
    });

  };

}
