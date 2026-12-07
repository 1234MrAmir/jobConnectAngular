import { Component, input } from '@angular/core';

@Component({
  selector: 'app-brand-header',
  templateUrl: './brand-header.html',
  styleUrl: './brand-header.css',
})
export class BrandHeader {
  readonly showBell = input(true);
}
