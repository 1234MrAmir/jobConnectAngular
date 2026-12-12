import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegistrationSuccessfully } from './registration-successfully';

describe('RegistrationSuccessfully', () => {
  let component: RegistrationSuccessfully;
  let fixture: ComponentFixture<RegistrationSuccessfully>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationSuccessfully],
    }).compileComponents();

    fixture = TestBed.createComponent(RegistrationSuccessfully);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
