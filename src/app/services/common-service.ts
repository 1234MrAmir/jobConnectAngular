import { HttpClient } from '@angular/common/http';
import { Injectable, isDevMode } from '@angular/core';
import { CandidateEducation, CandidateExperience, CandidateJobPreference, CandidateProfile, CandidateProfileNew, CandidateResume, IDashboardSummary, IGetApplicationHistoryDto, IGetJobApplicationDto, Ijob, IJobApplicationDto, IjobCategory, IjobDetails, ILoginDto, ILoginResponse, IRecruiterLoginDto, IRecruiterRegister, IresetPass, ISavedJobGet, ISavedJobPost, IUserRegister, newAddPassword, VerifyEmailOtpDto } from './ICommonInterface';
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

    // User Registrataion
    userRegistrataion(user: IUserRegister) {
        return this.http.post<IUserRegister>(`${this.apiUrl}/Auth/register`, user);
    }

    // User Email and OTP Verification
    userEmailOTP_Verification(emailOTP: VerifyEmailOtpDto) {
        return this.http.post<VerifyEmailOtpDto>(`${this.apiUrl}/Auth/email-otp-verification`, emailOTP);
    }

    //User Login
    userLogin(data: ILoginDto): Observable<ILoginResponse> {
        return this.http.post<ILoginResponse>(`${this.apiUrl}/Auth/login`, data);
    }

    //User Profile Data Fetch by user Id
    getProfileByUserId(userId: string): Observable<CandidateProfile> {
        return this.http.get<CandidateProfile>(`${this.apiUrl}/CandidateDashboard/by-user/${userId}`);
    }

    //Candidate Post API
    // updateProfile(id: number, payload: Partial<CandidateProfileNew | FormData>): Observable<CandidateProfile> {
    //     return this.http.put<CandidateProfile>(`${this.apiUrl}/CandidateDashboard/candidate-profile/${id}`, payload);
    // }
    updateProfile(id: number, payload: Partial<CandidateProfileNew | FormData>): Observable<CandidateProfileNew> {
        return this.http.put<CandidateProfileNew>(`${this.apiUrl}/CandidateDashboard/candidate-profile/${id}`, payload);
    }

    // Job Career Preferences post API
    jobPreferences(jobData: CandidateJobPreference) {
        return this.http.post<CandidateJobPreference>(`${this.apiUrl}/CandidateDashboard/career-preferences`, jobData);
    }

    // Candidate Education Preferences post API
    candidateEducation(educatinData: CandidateEducation) {
        return this.http.post<CandidateEducation>(`${this.apiUrl}/CandidateDashboard/add-education`, educatinData);
    }

    //  Candidate Experience post API
    candidateEmployment(experienceData: CandidateExperience) {
        return this.http.post<CandidateExperience>(`${this.apiUrl}/CandidateDashboard/candidate-experience`, experienceData);
    }

    //  Resumue Upload post API
    uploadResume(resumeData: Partial<CandidateResume | FormData>) {
        return this.http.post<CandidateResume>(`${this.apiUrl}/CandidateDashboard/upload-resume`, resumeData);
    }

    //Resume Update Patch API
    updateResume(id: Number, resumeData: Partial<CandidateResume | FormData>) {
        return this.http.patch<CandidateResume>(`${this.apiUrl}/CandidateDashboard/resume-update/${id}`, resumeData);
    }

    // Add Candidate Skills post API
    addSkills(skillsData: { candidateProfileId: number; skills: string[] }) {
        return this.http.post(`${this.apiUrl}/CandidateDashboard/add-skills`, skillsData);
    }

    // Get Candidadte Prodile Selected Entity Data By user Id 
    candidateProfile(userId: Number): Observable<CandidateProfile> {
        return this.http.get<CandidateProfile>(`${this.apiUrl}/CandidateDashboard/profile/${userId}`);
    }

    // Reset Passeword Pathc API
    resetPassword(userReset: IresetPass) {
        return this.http.patch<IresetPass>(`${this.apiUrl}/Auth/reset-password`, userReset);
    }

    // Forgot Password API of 3 part 

    // Forgot Password Post API - part => 1 
    forgotPass(email: string) {
        return this.http.post<any>(`${this.apiUrl}/Auth/forgot-password-otp-sent`, null, {
            params: { email }
        });
    }

    // Forgot Password OTP Verification API - part => 2
    forgotPasswordOTPVerification(payload: VerifyEmailOtpDto) {
        return this.http.post<VerifyEmailOtpDto>(`${this.apiUrl}/Auth/forgot-password-otp-verification`, payload);
    }

    // Forgot Password Update Verification API - part => 3
    newForgotPasswordAdd(payload: newAddPassword) {
        return this.http.patch<newAddPassword>(`${this.apiUrl}/Auth/forgot-password-add`, payload)
    }

    // Saved Jobs Post API
    savedJobs(SaveJobsData: ISavedJobPost): Observable<ISavedJobPost> {
        return this.http.post<ISavedJobPost>(`${this.apiUrl}/SavedJobs/saved-jobs`, SaveJobsData);
    }

    // Saved Jobs Get API
    getSavedJobs(candidateProfileId: Number): Observable<ISavedJobGet[]> {
        return this.http.get<ISavedJobGet[]>(`${this.apiUrl}/SavedJobs/get-saved-jobs/${candidateProfileId}`);
    }

    // Saved Jobs Delete API
    deleteSavedJobs(jobId: number) {
        return this.http.delete<{ message: string }>(`${this.apiUrl}/SavedJobs/delete-saved-job/${jobId}`);
    }

    // Apply Job Applications Post API
    jobApplications(jobApplicationaPayload: IJobApplicationDto): Observable<IJobApplicationDto> {
        return this.http.post<IJobApplicationDto>(`${this.apiUrl}/JobApplications/applications`, jobApplicationaPayload);
    }

    // Job Applications Get API
    getJobApplications(candidateProfileId: Number): Observable<IGetJobApplicationDto[]> {
        return this.http.get<IGetJobApplicationDto[]>(`${this.apiUrl}/JobApplications/get-applications/${candidateProfileId}`);
    }

    // Application History Status Get API
    getApplicationHistory(jobId: Number): Observable<IGetApplicationHistoryDto[]> {
        return this.http.get<IGetApplicationHistoryDto[]>(`${this.apiUrl}/JobApplications/get-applications-history/${jobId}`);
    }

    // Dashboard Data Summry Get API
    getDashboardSummary(candidateId: Number): Observable<IDashboardSummary> {
        return this.http.get<IDashboardSummary>(`${this.apiUrl}/CandidateDashboard/dashboard/${candidateId}`)
    }



    //==================== Recruiter Registration ===========================//

    // Recruiter Registrataion
    recruiterRegistration(Recruiter: IRecruiterRegister): Observable<IRecruiterRegister> {
        return this.http.post<IRecruiterRegister>(`${this.apiUrl}/Auth/recruiter-registration/`, Recruiter)
    }

    // Recruiter Email and OTP Verification API
    recruiterEmailOtpVerification(emailOTP: VerifyEmailOtpDto) {
        return this.http.post<VerifyEmailOtpDto>(`${this.apiUrl}/Auth/recruiter-email-otp-verification`, emailOTP);
    }
    
    // Recruiter Account Approval API from Admin Side
    recruiterAccountApprovalByAdmin(email: string){
        return this.http.post<any>(`${this.apiUrl}/Auth/recruiter-form-approval-by-admin`, null, {
            params: { email }
        });
    }

    // Recruiter Login Post API
    recruiterLogin(data: IRecruiterLoginDto):Observable<ILoginResponse>{
        return this.http.post<ILoginResponse>(`${this.apiUrl}/Auth/recruiter-login`, data)
    }
}
