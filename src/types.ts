export interface ServiceItem {
  id: string;
  title: string;
  iconName: string;
  shortDescription: string;
  detailedDescription: string;
  category: 'preventive' | 'restorative' | 'cosmetic' | 'education' | 'emergency';
  whatToExpect: string[];
  durationEstimate: string;
  suitableFor: string;
  importantNote: string;
}

export interface InstagramReel {
  id: string;
  title: string;
  category: 'Dental Tips' | 'Patient Communication' | 'Professional Advice' | 'Myth vs Fact';
  thumbnailUrl: string;
  duration: string;
  views: string;
  likes: string;
  commentsCount: number;
  caption: string;
  keyTakeaways: string[];
  audioTitle: string;
  instagramUrl: string;
}

export interface Testimonial {
  id: string;
  author: string;
  isInitialOnly?: boolean;
  role: 'Patient' | 'Instagram Follower' | 'Dental Student / Colleague';
  location: string;
  content: string;
  rating: number;
  source: 'Google Review' | 'Instagram Community' | 'Verified Clinic Patient';
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Appointments' | 'Clinic & Location' | 'Insurance & Fees' | 'Patient Care' | 'Content';
}

export interface AppointmentFormData {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  isFirstVisit: boolean;
  reasonForVisit: string;
  message: string;
  hasConsented: boolean;
}

export type ModalType = 
  | null
  | { type: 'service'; service: ServiceItem }
  | { type: 'reel'; reel: InstagramReel }
  | { type: 'about_more' }
  | { type: 'privacy_policy' }
  | { type: 'terms_of_use' }
  | { type: 'medical_disclaimer' }
  | { type: 'accessibility' }
  | { type: 'booking_success'; bookingId: string; data: AppointmentFormData };
