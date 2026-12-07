import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { JOBS } from '../../core/job.model';
import { FeaturedJobCard } from './featured-job-card';

describe('FeaturedJobCard', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [FeaturedJobCard], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(FeaturedJobCard);
    fixture.componentRef.setInput('job', JOBS[0]);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
