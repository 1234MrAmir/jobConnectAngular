import { Component } from '@angular/core';
import { SidebarButton } from '../../shared/sidebar-button/sidebar-button';

@Component({
  imports: [SidebarButton],
  selector: 'app-job-details',
  styleUrl: './job-details.css',
  templateUrl: './job-details.html',
})
export class JobDetails {}
