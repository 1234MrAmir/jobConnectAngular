import { Component, input } from '@angular/core';
import { SidebarButton } from '../sidebar-button/sidebar-button';
import { BrandLogo } from '../brand-logo/brand-logo';

@Component({
  selector: 'app-brand-header',
    imports: [SidebarButton, BrandLogo],
  templateUrl: './brand-header.html',
  styleUrl: './brand-header.css',
})
export class BrandHeader {
  readonly showBell = input(true);
}
