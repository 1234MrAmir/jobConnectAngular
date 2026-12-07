import { Component, signal, WritableSignal } from '@angular/core';
import { CommonService } from '../../services/common-service';
import { Ijob } from '../../services/ICommonInterface';

@Component({
  selector: 'app-featured-job-card',
  imports: [],
  templateUrl: './featured-job-card.html',
  styleUrl: './featured-job-card.css',
})
export class FeaturedJobCard {

  getjob: WritableSignal<Ijob[] | undefined> = signal<Ijob[] | undefined>(undefined);
  constructor(private services: CommonService) { }

  ngOnInit() {
    this.getJobs();
  }

  getJobs() {
    return this.services.getAllJob().subscribe((jobsdata) => {
      return this.getjob.set(jobsdata)
    })
  }
}
