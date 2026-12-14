import { Component, signal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [BottomNav, SidebarButton, FormsModule],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile {
  isProfileSheetOpen = false;

  profile: any = null;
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
        // console.log(res);        
        this.profile = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }



  profileForm = {
  profilePhoto: null as string | null,
  mobileNumber: null as string | null,
  dateOfBirth: null as string | null,
  gender: null as string | null,
  country: null as string | null,
  state: null as string | null,
  city: null as string | null,
  address: null as string | null,
  jobTitle: null as string | null,
  summary: null as string | null,
  totalExperience: null as number | string | null,
};

openProfileSheet() {
  const p = this.profile;
  this.profileForm = {
    profilePhoto: p?.profilePhoto ?? null,
    mobileNumber: p?.mobileNumber ?? null,
    dateOfBirth: p?.dateOfBirth ? String(p.dateOfBirth).slice(0, 10) : null,
    gender: p?.gender ?? null,
    country: p?.country ?? null,
    state: p?.state ?? null,
    city: p?.city ?? null,
    address: p?.address ?? null,
    jobTitle: p?.jobTitle ?? null,
    summary: p?.summary ?? null,
    totalExperience: p?.totalExperience ?? null,
  };
  this.isProfileSheetOpen = true;
}

closeProfileSheet() {
  this.isProfileSheetOpen = false;
}

saveProfile() {
  // Yahan apna service call lagao (e.g. PUT /api/CandidateProfile/...)
  console.log('Saving profile payload:', this.profileForm);
  this.isProfileSheetOpen = false;
}

}
