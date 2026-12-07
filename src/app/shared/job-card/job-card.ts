import { Component, input, output, signal, WritableSignal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { Ijob } from '../../services/ICommonInterface';

@Component({
  selector: 'app-job-card',
  imports: [],
  templateUrl: './job-card.html',
  styleUrl: './job-card.css',
})
export class JobCard {
  readonly saved = input(false);
  readonly toggleSave = output<number>();

  getjob: WritableSignal<Ijob[] | undefined> = signal<Ijob[] | undefined>(undefined);

  constructor(private service: CommonService) { }

  ngOnInit() {
    this.getJobs();
  }

  getJobs() {
    return this.service.getAllJob().subscribe((data) => {
      return this.getjob.set(data);
    })
  }

}
