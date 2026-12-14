import { Component, signal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CandidateProfile, CandidateProfileNew } from '../../services/ICommonInterface';

@Component({
  imports: [BottomNav, SidebarButton, ReactiveFormsModule],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile {
  profile = signal<CandidateProfile | undefined>(undefined);
  uName = '';
  constructor(private service: CommonService, private jwtService: JwtService) { };
  ngOnInit() {
    let id = this.jwtService.getUserData()?.userId ?? '';
    let userName = this.jwtService.getUserData()?.username ?? '';
    this.uName = userName;
    this.userProfile(id);
  }

  // Find User Details
  userProfile(id: string) {
    this.service.getProfileByUserId(id).subscribe({
      next: (res) => {
        console.log(res);
        // this.profile = res;
        this.profile.set(res)
      },
      error: (err) => {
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
          console.log(res);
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

  // Education Form
  isEducationSheetOpen = false;
  openEducationSheet() {
    this.isEducationSheetOpen = true;
  }
  closeEducationSheet() {
    this.isEducationSheetOpen = false;
  }

  // Employment Form
  isEmploymentSheetOpen = false;
  openEmploymentSheet() {
    this.isEmploymentSheetOpen = true;
  }
  closeEmploymentSheet() {
    this.isEmploymentSheetOpen = false;
  }

  //  Key Skills
  isSkillsSheetOpen = false;
  skillInput = '';
  skillsList: string[] = [];
  openSkillsSheet() {
    this.isSkillsSheetOpen = true;
  }
  closeSkillsSheet() {
    this.isSkillsSheetOpen = false;
  }
  addSkill() {
    const value = this.skillInput.trim();
    if (!value) return;

    if (!this.skillsList.some((s) => s.toLowerCase() === value.toLowerCase())) {
      this.skillsList.push(value);
    }
    this.skillInput = '';
  }
  removeSkill(index: number) {
    this.skillsList.splice(index, 1);
  }

  // Resume
  isResumeSheetOpen = false;
  openResumeSheet() {
    this.isResumeSheetOpen = true;
  }
  closeResumeSheet() {
    this.isResumeSheetOpen = false;
  }

}
