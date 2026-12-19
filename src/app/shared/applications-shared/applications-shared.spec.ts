import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApplicationsShared } from './applications-shared';

describe('ApplicationsShared', () => {
  let component: ApplicationsShared;
  let fixture: ComponentFixture<ApplicationsShared>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplicationsShared],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplicationsShared);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
