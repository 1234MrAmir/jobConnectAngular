export type JobLogo = 'react' | 'python' | 'uiux' | 'web' | 'frontend';
export type JobCategory = 'Frontend' | 'Backend' | 'Design';

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  logo: JobLogo;
  category: JobCategory;
}

export const JOBS: Job[] = [
  { id: 1, title: 'React Developer', company: 'Tech Solutions Pvt. Ltd.', location: 'Remote', type: 'Full Time', salary: '₹5L - ₹8L/yr', logo: 'react', category: 'Frontend' },
  { id: 2, title: 'Python Developer', company: 'XYZ Corp', location: 'Noida', type: 'Part Time', salary: '₹6L - ₹8L/yr', logo: 'python', category: 'Backend' },
  { id: 3, title: 'UI/UX Designer', company: 'Design Hub', location: 'Delhi', type: 'Part Time', salary: '₹5L - ₹7L/yr', logo: 'uiux', category: 'Design' },
  { id: 4, title: 'Web Developer', company: 'SoftTech Solutions', location: 'Lucknow', type: 'Full Time', salary: '₹4L - ₹6L/yr', logo: 'web', category: 'Frontend' },
];

export const FEATURED_JOB: Job = {
  id: 5, title: 'Frontend Developer', company: 'Inventive Infosoft', location: 'Bareilly, UP',
  type: 'Full Time', salary: '₹4L - ₹6L/yr', logo: 'frontend', category: 'Frontend',
};
