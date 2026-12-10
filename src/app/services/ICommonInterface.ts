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

export interface IjobCategory{
  categoryId : number;
  categoryName: string
}