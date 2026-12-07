import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Ijob } from './ICommonInterface';

@Injectable({
    providedIn: 'root'
})

export class CommonService {
    // private readonly apiUrl = "https://localhost:7034/api/Jobs/job-gets";
    // private readonly apiUrl = "http://find-job.runasp.net/api/Jobs/job-gets";
    private readonly apiUrl = "/api/Jobs/job-gets";

    constructor(private http: HttpClient) { }

    getAllJob() {
        return this.http.get<Ijob []>(this.apiUrl);
    }
}
