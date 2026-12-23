import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectRegistration } from './select-registration';

describe('SelectRegistration', () => {
  let component: SelectRegistration;
  let fixture: ComponentFixture<SelectRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
