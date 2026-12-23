import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecruiterApproval } from './recruiter-approval';

describe('RecruiterApproval', () => {
  let component: RecruiterApproval;
  let fixture: ComponentFixture<RecruiterApproval>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterApproval],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterApproval);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
