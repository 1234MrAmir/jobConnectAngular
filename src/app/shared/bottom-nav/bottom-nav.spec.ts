import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BottomNav } from './bottom-nav';

describe('BottomNav', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [BottomNav], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(BottomNav);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('fills the profile icon only when profile is active', async () => {
    await TestBed.configureTestingModule({ imports: [BottomNav], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(BottomNav);
    fixture.componentRef.setInput('active', 'profile');
    fixture.detectChanges();

    const profileIcon = fixture.nativeElement.querySelector('a[href="/profile"] svg');
    expect(profileIcon.getAttribute('fill')).toBe('currentColor');

    fixture.componentRef.setInput('active', 'jobs');
    fixture.detectChanges();
    expect(profileIcon.getAttribute('fill')).toBe('none');
  });
});
