import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterRegistration } from './recruiter-registration';

describe('RecruiterRegistration', () => {
  let component: RecruiterRegistration;
  let fixture: ComponentFixture<RecruiterRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
