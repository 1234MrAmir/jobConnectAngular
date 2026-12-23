import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonService } from '../../services/common-service';

@Component({
  imports: [RouterLink],
  selector: 'app-recruiter-approval',
  styleUrl: './recruiter-approval.css',
  templateUrl: './recruiter-approval.html',
})
export class RecruiterApproval {
  isLoading = signal(false);
  recruiterEmail = signal<string>('');
  recruiterName = signal<string>('');
  constructor(private service: CommonService, private activeRoute: ActivatedRoute, private router:Router) { };

  ngOnInit() {
    const email = this.activeRoute.snapshot.queryParamMap.get('email') ?? '';
    const name = this.activeRoute.snapshot.queryParamMap.get('name') ?? '';
    this.recruiterEmail.set(email);
    this.recruiterName.set(name);
  }

  recruiterSubmit(recruiterEmail: string) {
    this.isLoading.set(true)
    this.service.recruiterAccountApprovalByAdmin(recruiterEmail).subscribe({
      next: (res) => {
        if (res) {
          this.isLoading.set(false)
          console.log(res);
          this.router.navigate(['admin-dashboard']);
        }
      },
      error: (err) => {
        this.isLoading.set(false)
        console.log(err?.error?.message);
      }
    })
  }
}
