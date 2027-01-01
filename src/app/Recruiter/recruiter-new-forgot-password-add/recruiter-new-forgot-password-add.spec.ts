import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterNewForgotPasswordAdd } from './recruiter-new-forgot-password-add';

describe('RecruiterNewForgotPasswordAdd', () => {
  let component: RecruiterNewForgotPasswordAdd;
  let fixture: ComponentFixture<RecruiterNewForgotPasswordAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterNewForgotPasswordAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterNewForgotPasswordAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
