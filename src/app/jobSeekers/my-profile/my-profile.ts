import { Component, signal } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { CommonService } from '../../services/common-service';
import { JwtService } from '../../services/jwt-service';

@Component({
  imports: [BottomNav, SidebarButton],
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
}
