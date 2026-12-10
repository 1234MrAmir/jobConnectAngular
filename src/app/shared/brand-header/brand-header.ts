import { Component, input } from '@angular/core';
import { SidebarButton } from '../sidebar-button/sidebar-button';

@Component({
  selector: 'app-brand-header',
    imports: [SidebarButton],
  templateUrl: './brand-header.html',
  styleUrl: './brand-header.css',
})
export class BrandHeader {
  readonly showBell = input(true);
}
