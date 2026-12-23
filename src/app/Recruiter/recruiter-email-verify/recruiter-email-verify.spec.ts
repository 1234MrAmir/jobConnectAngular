import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterEmailVerify } from './recruiter-email-verify';

describe('RecruiterEmailVerify', () => {
  let component: RecruiterEmailVerify;
  let fixture: ComponentFixture<RecruiterEmailVerify>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterEmailVerify],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterEmailVerify);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
