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

