import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BrandHeader } from './brand-header';

describe('BrandHeader', () => {
  it('should create', async () => {
    await TestBed.configureTestingModule({ imports: [BrandHeader], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(BrandHeader);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });
});
