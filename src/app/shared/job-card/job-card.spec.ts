import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { JOBS } from '../../core/job.model';
import { JobCard } from './job-card';

describe('JobCard', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [JobCard], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(JobCard);
    fixture.componentRef.setInput('job', JOBS[0]);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
