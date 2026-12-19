import { Component, signal } from '@angular/core';
import {  Router, RouterLink, RouterLinkActive } from '@angular/router';
import { JwtService } from '../../services/jwt-service';
import { UserImage } from '../user-image/user-image';

@Component({
  imports: [RouterLink, UserImage, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  userName = signal('Guest');
  userEmail = signal('guest@gmail.com')
  constructor(private jwtService: JwtService, private router:Router) { };
  ngOnInit() {
    const uName = this.jwtService.getUserData()?.username ?? 'Guest';
    const uEmail = this.jwtService.getUserData()?.email ?? 'guest@gmail.com';
    this.userName.set(uName);
    this.userEmail.set(uEmail);
  }

  logOut(){
    this.jwtService.removeToken();   
    window.location.reload();
  }
}
