import { Component } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { UserImage } from '../../shared/user-image/user-image';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';

@Component({
  imports: [BottomNav, UserImage, SidebarButton],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
