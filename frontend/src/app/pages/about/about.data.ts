import { COURSES_DATA, INSTITUTE_INFO } from '../../data/courses.data';

export interface LearningAreaConfig {
  title: string;
  icon: string;
  description: string;
  courseIds: readonly string[];
}

export interface GoogleReviewItem {
  author: string;
  rating: number;
  text: string;
}

export interface GoogleRatingConfig {
  rating: number;
  maxRating: number;
  reviewCount: number;
  profileUrl: string;
  reviews: readonly GoogleReviewItem[];
}

export interface AboutFaqItem {
  question: string;
  answer: string;
}

export const ABOUT_GOOGLE_RATING: GoogleRatingConfig = {
  rating: 4.7,
  maxRating: 5,
  reviewCount: 45,
  profileUrl: INSTITUTE_INFO.googleMapsUrl,
  // Kept empty unless verbatim reviews from the Dattawadi Google Business Profile are supplied
  reviews: [],
};

export const ABOUT_LEARNING_AREAS: readonly LearningAreaConfig[] = [
  {
    title: 'Office & Productivity',
    icon: 'file-text',
    description: 'Build everyday computer fluency for documentation, spreadsheets, and office coordination.',
    courseIds: ['ms-office', 'advanced-excel', 'data-entry', 'office-assistance'],
  },
  {
    title: 'Accounting & Finance',
    icon: 'calculator',
    description: 'Develop practical skills in computerized accounting, GST billing, and banking fundamentals.',
    courseIds: ['tally-prime-gst', 'bfsi'],
  },
  {
    title: 'Design & Creativity',
    icon: 'palette',
    description: 'Explore visual design, print layouts, vector artwork, and digital video editing tools.',
    courseIds: ['photoshop', 'coreldraw', 'illustrator', 'video-editing'],
  },
  {
    title: 'Technical & Programming',
    icon: 'code',
    description: 'Learn technical drafting, web foundations, programming logic, AI concepts, and digital safety.',
    courseIds: ['autocad', 'html-with-css', 'c-programming', 'ai-ml-basics', 'cyber-security'],
  },
  {
    title: 'Personal Development',
    icon: 'message-square',
    description: 'Strengthen workplace communication, interview readiness, and professional confidence.',
    courseIds: ['soft-skills'],
  },
];

export const ABOUT_APPROACH_CARDS = [
  {
    icon: 'layers',
    title: 'Step-by-Step Learning',
    description:
      'Topics progress from foundational concepts to practical tasks so beginners and upskilling learners stay comfortable.',
  },
  {
    icon: 'laptop',
    title: 'Practical Computer Skills',
    description:
      'Learning emphasizes hands-on computer usage so students build familiarity with real everyday workflows.',
  },
  {
    icon: 'monitor',
    title: 'Software-Based Learning',
    description:
      'Modules focus directly on the office, accounting, design, and coding applications used in real workplaces.',
  },
  {
    icon: 'trending-up',
    title: 'Skill Development',
    description:
      'Consistent guided practice helps learners turn theoretical familiarity into dependable digital capability.',
  },
] as const;

export const ABOUT_WHY_CHOOSE = [
  {
    icon: 'book-open',
    title: 'Multiple Computer Course Options',
    description: 'Choose from 16 distinct courses spanning office tools, accounting, design, coding, and career skills.',
  },
  {
    icon: 'compass',
    title: 'Different Areas of Learning',
    description: 'Explore five focused domains so students can align learning with their academic or career interests.',
  },
  {
    icon: 'circle-check',
    title: 'Individual Course Selection',
    description: 'Pick and enquire about any single course directly when you want focused training in one tool.',
  },
  {
    icon: 'sliders-horizontal',
    title: 'Flexible Learning Options',
    description: 'Select individual courses or structured learning combinations tailored to your goals.',
  },
  {
    icon: 'zap',
    title: 'Practical Skill Development',
    description: 'Build usable computer proficiency designed around real-world software tasks and practice.',
  },
] as const;

export const ABOUT_FAQS: readonly AboutFaqItem[] = [
  {
    question: 'What courses are available at Yash Computers?',
    answer: 'Yash Computers offers 16 computer courses across various learning areas.',
  },
  {
    question: 'Are DCA, ADCA and MDCA combinations available?',
    answer: 'DCA, ADCA and MDCA combinations are available.',
  },
  {
    question: 'Is English and Marathi Typing included with combo packages?',
    answer: 'English Typing and Marathi Typing are free with applicable combo packages.',
  },
  {
    question: 'How can I know the course fees and batch timings?',
    answer: 'Contact the institute for current fees and batch schedules.',
  },
  {
    question: 'Where is Yash Computers located?',
    answer: 'The institute is located in Dattawadi, Pune.',
  },
];

export function resolveLearningAreaCourses(courseIds: readonly string[]): string[] {
  const nameMap = new Map(COURSES_DATA.map((c) => [c.id, c.name]));
  return courseIds.map((id) => nameMap.get(id)).filter((name): name is string => Boolean(name));
}
