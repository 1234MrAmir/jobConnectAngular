import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewForgotPasswordAdd } from './new-forgot-password-add';

describe('NewForgotPasswordAdd', () => {
  let component: NewForgotPasswordAdd;
  let fixture: ComponentFixture<NewForgotPasswordAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewForgotPasswordAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(NewForgotPasswordAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
