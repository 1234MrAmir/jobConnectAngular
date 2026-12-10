import { Component } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [BottomNav, SidebarButton, RouterLink],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile {}
