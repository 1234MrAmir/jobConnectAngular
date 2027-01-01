export interface Ijob {
  jobId: number;
  companyId: number;
  jobTitle: string;
  description: string;
  location?: string | null;
  jobType?: string | null;
  experienceRequired?: string | null;
  minSalary?: number | null;
  maxSalary?: number | null;
  status: string;
  companyName: string;
  industry?: string | null;
  country?: string | null;
  companyLogo?: string | null;
  categoryName: string;
  isActive: boolean;
}

export interface IjobCategory {
  categoryId: number;
  categoryName: string
}

export interface IjobDetails {
  jobId: number;
  companyId: number;
  categoryId: number;
  postedByUserId: number;
  jobTitle: string;
  description: string;
  location?: string | null;
  jobType?: string | null;
  experienceRequired?: string | null;
  minSalary?: number | null;
  maxSalary?: number | null;
  closingDate: string;
  createdAt: string;
  companyName: string;
  industry?: string | null;
  companyLogo?: string | null;
  websiteUrl?: string | null;
  country?: string | null;
  state?: string | null;
  city?: string | null;
  officeAddress?: string | null;
  linkedInUrl?: string | null;
  categoryName: string;
}

export interface IUserRegister {
  fullName: string;
  email: string;
  passwordHash: string;
  phoneNumber: string;
  roleName: string;
}

export interface IJwtUserData {
  userId: string;
  username: string;
  role: string;
  email: string;
}

export interface VerifyEmailOtpDto {
  email: string;
  otpHash: string
}

export interface ILoginDto {
  email: string,
  passwordHash: string
}

export interface ILoginResponse {
  message: string;
  jwtToken: string;
}

// New Interface added
export interface CandidateEducation {
  educationId?: number;
  candidateProfileId?: number;
  qualification?: string | null;
  course?: string | null;
  institution?: string | null;
  startYear?: number | null;
  passingYear?: number | null;
}

export interface CandidateExperience {
  experienceId?: number;
  candidateProfileId?: number;
  companyName?: string | null;
  jobTitle?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  currentlyWorking?: boolean;
  description?: string | null;
}

export interface CandidateJobPreference {
  preferenceId?: number;
  candidateProfileId?: number;
  preferredJobRole?: string | null;
  preferredLocation?: string | null;
  jobType?: string | null;
  expectedSalary?: string | null;
  workMode?: string | null;
}

export interface CandidateResume {
  resumeId?: number;
  candidateProfileId?: number;
  fileName?: string | null;
  fileUrl?: string | null;
  uploadedAt?: string | null;
  isDefault?: boolean;
}

export interface JobApplication {
  jobApplicationId?: number;
  jobId?: number;
  candidateProfileId?: number;
  appliedDate?: string | null;
  status?: string | null;
}

export interface SavedJob {
  savedJobId?: number;
  jobId?: number;
  candidateProfileId?: number;
  savedDate?: string | null;
}

export interface User {
  userId: number;
  userName?: string | null;
  email?: string | null;
}

export interface Skill {
  skillId?: number;
  skillName: string;
}

export interface CandidateProfile {
  candidateProfileId: number;
  userId: number;
  profilePhoto?: string | null;
  mobileNumber?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
  country?: string | null;
  state?: string | null;
  city?: string | null;
  address?: string | null;
  jobTitle?: string | null;
  summary?: string | null;
  totalExperience?: number | null;

  candidateEducations?: CandidateEducation[];
  candidateExperiences?: CandidateExperience[];
  candidateJobPreferences?: CandidateJobPreference[];
  candidateResumes?: CandidateResume[];
  jobApplications?: JobApplication[];
  savedJobs?: SavedJob[];
  user?: User | null;
  skills?: Skill[];
}

export interface CandidateProfileNew {
  candidateProfileId: number;
  userId: string | null | Number;
  profilePhoto?: string | null;
  mobileNumber?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
  country?: string | null;
  state?: string | null;
  city?: string | null;
  address?: string | null;
  jobTitle?: string | null;
  summary?: string | null;
  totalExperience?: number | null;
}

export interface IresetPass{
  UserId? : Number | null | string ;
  PasswordHash? : String | null;
  NewPasswordHash? : String | null;
}

export interface newAddPassword{
 email?: string | null;
  PasswordHash? : String | null;
}

export interface ISavedJobPost{
  candidateProfileId: Number;
  jobId: Number;
  message?: string;
}

export interface ISavedJobGet {
  savedJobId: number;
  jobId: number;
  candidateProfileId: number;
  savedAt: string;
  jobTitle: string;
  jobType: string;
  description: string;
  location: string;
  minSalary: number;
  maxSalary: number;
  city: string;
  state: string;
  country: string;
  officeAddress: string;
  companyLogo: string | null;
}

export interface IJobApplicationDto {
  jobId: number;
  candidateProfileId: number;
  resumeId?: number | null;
  coverLetter?: string | null;
  UserId? : Number | null ;
  message? : string | null
}

export interface IGetJobApplicationDto {
  applicationId: number;
  jobId: number;
  candidateProfileId: number;
  resumeId: number | null;
  coverLetter: string | null;
  status: string;
  appliedAt: string;
  companyId: number;
  categoryId: number;
  jobTitle: string;
  location: string;
  jobType: string;
  companyName: string;
  companyLogo: string | null;
  fileUrl: string | null;
}

//=========== Application History Data Fetching ==============================//
export interface IApplicationStatusHistoryItem {
  historyId: number;
  oldStatus: string;
  newStatus: string;
  changedByUserId: number;
  changedAt: string;
}

export interface IGetApplicationHistoryDto {
  applicationId: number;
  jobId: number;
  status: string;
  appliedAt: string;
  jobTitle: string;
  companyName: string;
  companyLogo: string | null;
  histories: IApplicationStatusHistoryItem[];
}
//=========== Application History Data Fetching ==============================//


//=========== Dashboard Data Fetching ==============================//
export interface IDashboardSummary {
  applicationsCount: number;
  savedJobsCount: number;
  interviewsCount: number;
  offersCount: number;
}




// ==========================================Recruiter Interfaces================================================================ //


export interface IRecruiterRegister {
  fullName: string;
  email: string;
  passwordHash: string;
  phoneNumber: string;
  companyName: string;
  roleName: string;
}

export interface IRecruiterLoginDto {
  email: string,
  passwordHash: string,
  roleName : string
}