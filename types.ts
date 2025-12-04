export enum Category {
  IT = 'IT & Software',
  GRAPHIC_DESIGN = 'Graphic Design',
  MARKETING = 'Marketing',
  VIDEO_EDITING = 'Video Editing',
  ENGINEERING = 'Engineering',
  TEACHING = 'Teaching',
  SALES = 'Sales & Business',
  OFFICE_WORK = 'Office Work',
  SOCIAL_MEDIA = 'Social Media',
  REMOTE = 'Remote',
  MEDICAL = 'Medical & Health',
  CONTENT_WRITING = 'Content Writing',
  HR = 'Human Resources',
  FINANCE = 'Finance & Accounts',
}

export interface User {
  name: string;
  email: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  city: string;
  address?: string; 
  coordinates?: Coordinates;
  category: Category | string;
  stipend: string;
  postedDate: string; // Kept for fallback/initial display
  timestamp: number;  // Timestamp for dynamic "Time Ago" calculation
  type: 'On-site' | 'Remote' | 'Hybrid';
  description?: string;
  requirements?: string[];
  email?: string;
}

export interface InternshipFormData {
  companyName: string;
  jobTitle: string;
  category: string;
  city: string;
  email: string;
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
  read: boolean;
}

// Support for Google Identity Services
declare global {
  interface Window {
    google?: any;
  }
}