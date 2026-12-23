import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterLogin } from './recruiter-login';

describe('RecruiterLogin', () => {
  let component: RecruiterLogin;
  let fixture: ComponentFixture<RecruiterLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterLogin],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
