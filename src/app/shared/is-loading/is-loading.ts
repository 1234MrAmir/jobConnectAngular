import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  imports: [MatProgressSpinnerModule],
  selector: 'app-is-loading',
  styleUrl: './is-loading.css',
  templateUrl: './is-loading.html',
})
export class IsLoading {}
