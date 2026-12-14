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

// Basic Details/ Profile Summary/ Personal Details
isProfileSheetOpen = false;
openProfileSheet() {
  this.isProfileSheetOpen = true;
}
closeProfileSheet() {
  this.isProfileSheetOpen = false;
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
