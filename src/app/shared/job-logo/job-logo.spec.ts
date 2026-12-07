import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { JobLogoIcon } from './job-logo';

describe('JobLogoIcon', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [JobLogoIcon], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(JobLogoIcon);
    fixture.componentRef.setInput('logo', 'react');
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
