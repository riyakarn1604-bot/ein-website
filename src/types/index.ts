export interface Application {
  id: string;
  applicantName: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  status: 'pending' | 'processing' | 'approved' | 'rejected';
  submittedAt: string;
  updatedAt: string;
  plan: 'basic' | 'priority' | 'premium';
  amount: number;
  country: string;
  industry: string;
}

export interface FormStep1 {
  legalBusinessName: string;
  tradeName: string;
  businessAddress: string;
  country: string;
  state: string;
  zipCode: string;
}

export interface FormStep2 {
  fullName: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  residentialAddress: string;
}

export interface FormStep3 {
  businessType: 'llc' | 'corporation' | 'partnership' | 'sole_proprietorship' | 'nonprofit' | '';
  businessStartDate: string;
  industryType: string;
  businessActivity: string;
}

export interface FormStep4 {
  passport: File | null;
  governmentId: File | null;
  businessCertificate: File | null;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  processing: string;
  features: string[];
  popular: boolean;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: number;
  review: string;
  businessType: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
