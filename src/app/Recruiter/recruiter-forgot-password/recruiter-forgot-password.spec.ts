import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterForgotPassword } from './recruiter-forgot-password';

describe('RecruiterForgotPassword', () => {
  let component: RecruiterForgotPassword;
  let fixture: ComponentFixture<RecruiterForgotPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterForgotPassword],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterForgotPassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
