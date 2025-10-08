export interface UserProfile {
  // Basic Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Professional Info
  jobTitle: string;
  company: string;
  yearsExperience: string;
  linkedInUrl: string;
  
  // Education
  school: string;
  degree: string;
  graduationYear: string;
  gpa: string;
  
  // Skills & Interests
  skills: string[];
  interests: string[];
  certifications: string;
  
  // Social Links
  githubUrl: string;
  twitterUrl: string;
  portfolioUrl: string;
  otherUrl: string;
  
  // Profile Picture & Bio
  profilePicture: string;
  bio: string;
}

export const initialProfile: UserProfile = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  jobTitle: '',
  company: '',
  yearsExperience: '',
  linkedInUrl: '',
  school: '',
  degree: '',
  graduationYear: '',
  gpa: '',
  skills: [],
  interests: [],
  certifications: '',
  githubUrl: '',
  twitterUrl: '',
  portfolioUrl: '',
  otherUrl: '',
  profilePicture: '',
  bio: ''
};