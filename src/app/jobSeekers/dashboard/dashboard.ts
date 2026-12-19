import { Component, signal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { UserImage } from '../../shared/user-image/user-image';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { JwtService } from '../../services/jwt-service';
import { CommonService } from '../../services/common-service';
import { CandidateProfileNew, IDashboardSummary } from '../../services/ICommonInterface';
import { ApplicationsShared } from '../../shared/applications-shared/applications-shared';
import { RouterLink } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  imports: [BottomNav, UserImage, SidebarButton, ApplicationsShared, RouterLink, MatProgressSpinnerModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  isLoading = signal<boolean>(false);
  candidateProfile = signal<CandidateProfileNew | undefined>(undefined)
  dashboardSummary = signal<IDashboardSummary | undefined>(undefined)
  userName = signal<any>(null);
  constructor(private jwtService: JwtService, private service: CommonService) { };


  getPhotoUrl(url?: string | null): string {
    if (!url) return '';
    if (url.startsWith('data:') || url.startsWith('blob:')) return url;
    return url.replace(/^https?:\/\/find-job\.runasp\.net/i, '');
  }
  ngOnInit() {
    const userId = Number(this.jwtService.getUserData()?.userId);
    const uName = this.jwtService.getUserData()?.username;
    this.userName.set(uName);
    if (!userId) {
      console.log("Log Out From the Dashboard Component");
      return
    }
    this.getCandidateProfile(userId);
  };

  // Candidate
  getCandidateProfile(userId: Number) {
    this.isLoading.set(true);
    this.service.candidateProfile(userId).subscribe({
      next: (res) => {
        // console.log(res);
         this.isLoading.set(false);
        this.candidateProfile.set(res);
        const profileId = Number(res?.candidateProfileId);
        if (profileId) {
          this.getDahsboardSummary(profileId);
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        console.log(err?.error?.message);

      }
    });
  };

  getDahsboardSummary(profileId: number) {
    this.service.getDashboardSummary(profileId).subscribe({
      next: (res) => {
        if (res) {
          // console.log(res);
          this.dashboardSummary.set(res);
        }
      },
      error: (err) => {
        console.log(err?.error?.message);

      }
    });
  };
}
