import { HttpClient } from '@angular/common/http';
import { Injectable, isDevMode } from '@angular/core';
import { Ijob, IjobCategory, IjobDetails } from './ICommonInterface';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class CommonService {
    //    private readonly apiUrl = "https://localhost:7034/api";
    //     // private readonly apiUrl = "http://find-job.runasp.net/api/Jobs/job-gets";
    //      //private readonly apiUrl = "/api/Jobs/job-gets";

    private readonly apiUrl = isDevMode()
        ? 'https://localhost:7034/api'
        : '/api';

    constructor(private http: HttpClient) { }


    // Get All Jobs
    getAllJob(): Observable<Ijob[]> {
        return this.http.get<Ijob[]>(`${this.apiUrl}/Jobs/job-gets`);
    }

    // Get Jobs categories
    getJobCategory(): Observable<IjobCategory[]> {
        return this.http.get<any>(`${this.apiUrl}/Jobs/job-category`)
    }

    // Get Job Details By Id
    getJobDetails(id: number) {
        return this.http.get<IjobDetails>(`${this.apiUrl}/Jobs/job-details/${id}`);
    }
}
