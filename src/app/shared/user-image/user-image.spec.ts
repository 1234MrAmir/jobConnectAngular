import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserImage } from './user-image';

describe('UserImage', () => {
  let component: UserImage;
  let fixture: ComponentFixture<UserImage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserImage],
    }).compileComponents();

    fixture = TestBed.createComponent(UserImage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
