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
});
