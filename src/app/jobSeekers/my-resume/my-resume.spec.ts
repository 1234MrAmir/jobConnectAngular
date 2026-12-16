import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyResume } from './my-resume';

describe('MyResume', () => {
  let component: MyResume;
  let fixture: ComponentFixture<MyResume>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyResume],
    }).compileComponents();

    fixture = TestBed.createComponent(MyResume);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
