import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { JobListing } from './job-listing';

describe('JobListing', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [JobListing], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(JobListing);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
