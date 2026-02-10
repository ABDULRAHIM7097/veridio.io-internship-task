export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'candidate' | 'admin';
}

export interface Application {
  id: string;
  candidateId: string;
  candidateName: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  education: string;
  resume: string;
  coverLetter: string;
  linkedin?: string;
  portfolio?: string;
  status: 'pending' | 'reviewing' | 'shortlisted' | 'rejected' | 'accepted';
  appliedAt: string;
  updatedAt: string;
}

export interface CandidateProfile {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  education: string;
  experience: string;
  skills: string[];
  resume?: string;
  linkedin?: string;
  portfolio?: string;
}
