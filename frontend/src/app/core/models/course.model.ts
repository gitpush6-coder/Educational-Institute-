export type CourseCategory =
  | 'Office & Accounting'
  | 'Design & Media'
  | 'Programming & Tech'
  | 'Career & BFSI';

export type ComboCode = 'DCA' | 'ADCA' | 'MDCA';

export interface Course {
  id: string;
  name: string;
  category: CourseCategory;
  icon: string;
  shortDescription: string;
  description: string;
  skills: string[];
  idealFor: string;
  isPopular?: boolean;
}

export interface ComboPlan {
  code: ComboCode;
  title: string;
  subtitle: string;
  requiredCourses: number;
  description: string;
  freeOffers: string[];
}

export interface EnquiryFormPayload {
  studentName: string;
  phone: string;
  email?: string;
  interest: string;
  message?: string;
}
