import { Category, Internship } from './types';

export const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID || '';

export const CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Peshawar',
  'Faisalabad',
  'Rawalpindi',
  'Multan',
  'Quetta',
  'Remote'
];

export const CATEGORIES_LIST = Object.values(Category);

// Capture the time when the app loads to calculate relative times for static data
const NOW = Date.now();
const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const STATIC_INTERNSHIPS: Internship[] = [
  {
    id: 'new-4',
    title: 'Python Django Developer Intern',
    company: 'SoftCircles',
    city: 'Lahore',
    address: 'Arfa Software Technology Park, Ferozepur Road, Lahore',
    coordinates: { lat: 31.4746, lng: 74.3470 },
    category: Category.IT,
    stipend: 'PKR 30,000 / Month',
    postedDate: 'Just now',
    timestamp: NOW,
    type: 'On-site',
    description: 'Join our backend team to work on scalable Python applications. Learning opportunity for Django and FAST API.',
    requirements: ['Python Basics', 'Django/Flask', 'SQL knowledge']
  },
  {
    id: 'new-5',
    title: 'Social Media Manager',
    company: 'Creative Chaos',
    city: 'Karachi',
    address: 'Zamzama Boulevard, DHA Phase 5, Karachi',
    coordinates: { lat: 24.8138, lng: 67.0423 },
    category: Category.SOCIAL_MEDIA,
    stipend: 'PKR 25,000 / Month',
    postedDate: 'Just now',
    timestamp: NOW - (1 * MINUTE),
    type: 'On-site',
    description: 'Manage our social media presence. Create content calendars and engage with the community.',
    requirements: ['Social Media Savvy', 'Canva/Photoshop', 'English Proficiency']
  },
  {
    id: 'new-2',
    title: 'Customer Support Representative',
    company: 'Ibex Global',
    city: 'Karachi',
    address: 'Ibex Tower, Shahrah-e-Faisal, Karachi',
    coordinates: { lat: 24.8607, lng: 67.0011 },
    category: Category.OFFICE_WORK,
    stipend: 'PKR 25,000 + Bonus',
    postedDate: '10 mins ago',
    timestamp: NOW - (10 * MINUTE),
    type: 'On-site',
    description: 'Handle international customer queries via email and chat. Excellent communication skills required.',
    requirements: ['Fluent English', 'Typing speed 30+ WPM', 'Night Shift']
  },
  {
    id: '1',
    title: 'Frontend React Developer Intern',
    company: 'TechSolutions PK',
    city: 'Karachi',
    address: 'Shahrah-e-Faisal, PECHS Block 6, Karachi',
    coordinates: { lat: 24.8668, lng: 67.0658 },
    category: Category.IT,
    stipend: 'PKR 25,000 / Month',
    postedDate: '25 mins ago',
    timestamp: NOW - (25 * MINUTE),
    type: 'On-site',
    description: 'We are looking for a passionate React developer to join our team. You will be working on real-world projects and learning modern web development practices.',
    requirements: ['Basic knowledge of HTML, CSS, JS', 'React basics', 'Eager to learn']
  },
  {
    id: '2',
    title: 'Medical / Pharmacy Intern',
    company: 'City International Hospital',
    city: 'Islamabad',
    address: 'Sector H-8/4, Islamabad, Pakistan',
    coordinates: { lat: 33.6844, lng: 73.0560 },
    category: Category.MEDICAL,
    stipend: 'PKR 20,000 / Month',
    postedDate: '40 mins ago',
    timestamp: NOW - (40 * MINUTE),
    type: 'On-site',
    description: 'Assist senior pharmacists in medicine management and patient counseling. Great for Pharm-D students.',
    requirements: ['Pharm-D Student/Fresh Grad', 'Detail Oriented', 'Medical Knowledge']
  },
  {
    id: 'new-3',
    title: 'Video Editor & Animator',
    company: 'Digital Next',
    city: 'Remote',
    address: 'Remote / Work from Home',
    coordinates: { lat: 30.3753, lng: 69.3451 },
    category: Category.VIDEO_EDITING,
    stipend: 'PKR 15,000 / Project',
    postedDate: '1 hour ago',
    timestamp: NOW - (1 * HOUR),
    type: 'Remote',
    description: 'Edit reels and short videos for social media. Must know Premiere Pro and After Effects.',
    requirements: ['Adobe Premiere Pro', 'CapCut', 'Creativity']
  },
  {
    id: '3',
    title: 'Content Writer (English)',
    company: 'WriteWave Agency',
    city: 'Remote',
    address: 'Remote / Work from Home',
    coordinates: { lat: 30.3753, lng: 69.3451 }, 
    category: Category.CONTENT_WRITING,
    stipend: 'PKR 15,000 / Month',
    postedDate: '1 hour ago',
    timestamp: NOW - (1 * HOUR) - (5 * MINUTE),
    type: 'Remote',
    description: 'Write engaging blog posts and articles for international clients. Must have excellent English grammar.',
    requirements: ['Excellent English', 'Research Skills', 'SEO Basics is a plus']
  },
  {
    id: '4',
    title: 'HR Intern (Recruitment)',
    company: 'PeopleFirst HR',
    city: 'Lahore',
    address: 'Main Boulevard, Gulberg III, Lahore',
    coordinates: { lat: 31.5097, lng: 74.3460 },
    category: Category.HR,
    stipend: 'PKR 18,000 / Month',
    postedDate: '2 hours ago',
    timestamp: NOW - (2 * HOUR),
    type: 'On-site',
    description: 'Screen CVs, schedule interviews, and assist in employee onboarding processes.',
    requirements: ['BBA/MBA (HR)', 'Good Communication', 'MS Office']
  },
  {
    id: '5',
    title: 'Accounts & Finance Intern',
    company: 'Meezan Corporate',
    city: 'Karachi',
    address: 'Meezan House, C-25 Estate Avenue, SITE, Karachi',
    coordinates: { lat: 24.8963, lng: 66.9930 },
    category: Category.FINANCE,
    stipend: 'PKR 22,000 / Month',
    postedDate: '3 hours ago',
    timestamp: NOW - (3 * HOUR),
    type: 'On-site',
    description: 'Assist the finance department in book-keeping, invoice processing, and bank reconciliations.',
    requirements: ['B.Com/ACCA', 'Excel Skills', 'Numbers Oriented']
  },
  {
    id: '6',
    title: 'Social Media Marketing Intern',
    company: 'BrandBoost Digital',
    city: 'Lahore',
    address: 'DHA Phase 5, Lahore, Pakistan',
    coordinates: { lat: 31.4646, lng: 74.3986 },
    category: Category.MARKETING,
    stipend: 'PKR 20,000 / Month',
    postedDate: 'Today',
    timestamp: NOW - (5 * HOUR),
    type: 'Hybrid',
    description: 'Manage social media accounts for our clients. Create engaging content and analyze performance metrics.',
    requirements: ['Good communication skills', 'Knowledge of Instagram/Facebook', 'Creative mindset']
  },
  {
    id: '7',
    title: 'Junior Graphic Designer',
    company: 'Creative Hub',
    city: 'Islamabad',
    address: 'Blue Area, Islamabad',
    coordinates: { lat: 33.7153, lng: 73.0673 },
    category: Category.GRAPHIC_DESIGN,
    stipend: 'Unpaid (Travel Allowance)',
    postedDate: 'Today',
    timestamp: NOW - (6 * HOUR),
    type: 'On-site',
    description: 'Assist our senior designers in creating logos, brochures, and social media posts. Great opportunity to build your portfolio.',
    requirements: ['Adobe Photoshop', 'Illustrator', 'Good aesthetic sense']
  },
  {
    id: '8',
    title: 'School Teacher Intern',
    company: 'Future Stars Academy',
    city: 'Rawalpindi',
    address: 'Satellite Town, Rawalpindi',
    coordinates: { lat: 33.6421, lng: 73.0560 },
    category: Category.TEACHING,
    stipend: 'PKR 12,000 / Month',
    postedDate: 'Yesterday',
    timestamp: NOW - (24 * HOUR),
    type: 'On-site',
    description: 'Assist senior teachers in class management and checking copies. Subject: Mathematics.',
    requirements: ['Bachelors degree', 'Patience with kids', 'Good math skills']
  }
];