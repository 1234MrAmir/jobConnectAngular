import { Component, signal, WritableSignal } from '@angular/core';
import { CandidateProfile } from '../../services/ICommonInterface';
import { JwtService } from '../../services/jwt-service';
import { CommonService } from '../../services/common-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-user-image',
  styleUrl: './user-image.css',
  templateUrl: './user-image.html',
})
export class UserImage {

  profile: WritableSignal<CandidateProfile | undefined> = signal<CandidateProfile | undefined>(undefined);
  userName = signal('');

  constructor(private jwtService: JwtService, private service: CommonService) { };
  ngOnInit() {
    const uName = this.jwtService.getUserData()?.username ?? '';
    this.userName.set(uName);
    const userId = Number(this.jwtService.getUserData()?.userId ?? '');
    if (!userId) {     
      console.log('User not logged in From UserImage Component');      
      return;
    }
    this.getUserProfile(userId);
  };
   getPhotoUrl(url?: string | null): string {
    if (!url) return '';
    if (url.startsWith('data:') || url.startsWith('blob:')) return url;
    return url.replace(/^https?:\/\/find-job\.runasp\.net/i, '');
  }


  getUserProfile(userId: Number) {
    this.service.candidateProfile(userId).subscribe({
      next: (res) => {
        if (res) {
          this.profile.set(res);
          // console.log('User profile:', res);
        } else {
          console.log('Server Error');
        }
      },
      error: (err) => {
        console.error('Error fetching user profile:', err);
      }
    });
  }

}
