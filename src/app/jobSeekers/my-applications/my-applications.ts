import { Component } from '@angular/core';
import { BottomNav } from '../../shared/bottom-nav/bottom-nav';

import { BrandHeader } from '../../shared/brand-header/brand-header';
import { ApplicationsShared } from '../../shared/applications-shared/applications-shared';

@Component({
  imports: [ BottomNav, BrandHeader, ApplicationsShared],
  selector: 'app-my-applications',
  styleUrl: './my-applications.css',
  templateUrl: './my-applications.html',
})
export class MyApplications {
  
}
