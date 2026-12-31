import { ComboPlan, Course, CourseCategory } from '../core/models/course.model';

export const INSTITUTE_INFO = {
  name: 'Yash Computers',
  tagline: 'Transforming Skills Into Success.',
  headline: 'Build Your Skills. Shape Your Future.',
  addressEn: 'Mhasoba Chowk, Near Mhasoba Temple, Dattawadi, Pune - 411030, Maharashtra, India',
  addressMr: 'म्हसोबा चौक, म्हसोबा मंदिराजवळ, दत्तवाडी, पुणे - 411030',
  primaryPhone: '8690328080',
  secondaryPhone: '7888280807',
  whatsappNumber: '918690328080',
  instagramUrl: 'https://www.instagram.com/yashcomputers_37210087',
  facebookUrl: 'https://www.facebook.com/yashcomputers37210087',
  googleMapsUrl: 'https://g.co/kgs/iXfgbcZ',
  freeTypingOffers: ['English Typing – FREE', 'Marathi Typing – FREE'],
} as const;

export const COURSE_CATEGORIES: readonly CourseCategory[] = [
  'Office & Accounting',
  'Design & Media',
  'Programming & Tech',
  'Career & BFSI',
];

export const COMBO_PLANS: readonly ComboPlan[] = [
  {
    code: 'DCA',
    title: 'DCA Combo',
    subtitle: 'Diploma in Computer Applications',
    requiredCourses: 2,
    description: 'Select any 2 courses from our 16-course catalog to build a focused dual-skill foundation.',
    freeOffers: ['English Typing – FREE', 'Marathi Typing – FREE'],
  },
  {
    code: 'ADCA',
    title: 'ADCA Combo',
    subtitle: 'Advanced Diploma in Computer Applications',
    requiredCourses: 3,
    description: 'Select any 3 courses from our 16-course catalog for a well-rounded multi-domain skillset.',
    freeOffers: ['English Typing – FREE', 'Marathi Typing – FREE'],
  },
  {
    code: 'MDCA',
    title: 'MDCA Combo',
    subtitle: 'Master Diploma in Computer Applications',
    requiredCourses: 4,
    description: 'Select any 4 courses from our 16-course catalog for comprehensive career readiness.',
    freeOffers: ['English Typing – FREE', 'Marathi Typing – FREE'],
  },
];

export const COURSES_DATA: readonly Course[] = [
  {
    id: 'ms-office',
    name: 'MS-Office',
    category: 'Office & Accounting',
    icon: 'file-text',
    shortDescription: 'Essential document creation, spreadsheets, presentations, and everyday workplace productivity.',
    description:
      'Build strong command over Microsoft Word, Excel, and PowerPoint through hands-on practical exercises tailored for students, job seekers, and office professionals.',
    skills: ['MS Word formatting & mail merge', 'MS Excel formulas & sheets', 'MS PowerPoint presentations', 'File & document management'],
    idealFor: 'Students, beginners, and office job aspirants',
    isPopular: true,
  },
  {
    id: 'advanced-excel',
    name: 'Advanced Excel',
    category: 'Office & Accounting',
    icon: 'table',
    shortDescription: 'Data analysis, complex formulas, pivot tables, lookups, and automated reporting workflows.',
    description:
      'Go beyond basic spreadsheets with practical training in lookup functions, dynamic pivot tables, data validation, conditional logic, and clean business dashboards.',
    skills: ['XLOOKUP / VLOOKUP & INDEX-MATCH', 'PivotTables & PivotCharts', 'Data cleaning & validation', 'Conditional formatting & reporting'],
    idealFor: 'MIS aspirants, analysts, and finance or operations staff',
    isPopular: true,
  },
  {
    id: 'tally-prime-gst',
    name: 'Tally Prime with GST',
    category: 'Office & Accounting',
    icon: 'calculator',
    shortDescription: 'Practical computerized accounting, vouchers, inventory control, and GST billing workflows.',
    description:
      'Learn end-to-end computerized accounting using Tally Prime, covering company creation, ledger management, GST-compliant invoicing, inventory tracking, and financial reports.',
    skills: ['Ledger & voucher entries', 'GST billing & tax setup', 'Inventory & stock management', 'Balance sheet & P&L reporting'],
    idealFor: 'Commerce students, accountants, and business owners',
    isPopular: true,
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'Design & Media',
    icon: 'image',
    shortDescription: 'Photo retouching, creative compositions, social media visuals, and raster graphic editing.',
    description:
      'Master layer-based image editing, selection tools, color correction, typography effects, and digital creatives ready for print and social platforms.',
    skills: ['Layers, masks & blending', 'Photo retouching & color grading', 'Social media banners & posters', 'Exporting for web & print'],
    idealFor: 'Aspiring graphic designers, photographers, and content creators',
    isPopular: true,
  },
  {
    id: 'coreldraw',
    name: 'CorelDRAW',
    category: 'Design & Media',
    icon: 'pen-tool',
    shortDescription: 'Vector illustration, print layouts, logos, brochures, and commercial DTP design.',
    description:
      'Develop precision vector design skills for creating business cards, pamphlets, flex banners, packaging layouts, and brand logos used across print studios.',
    skills: ['Vector drawing & Bezier curves', 'Logo & identity design', 'Brochure, flyer & card layouts', 'Print-ready CMYK preparation'],
    idealFor: 'Print designers, DTP operators, and creative entrepreneurs',
    isPopular: true,
  },
  {
    id: 'data-entry',
    name: 'Data Entry',
    category: 'Office & Accounting',
    icon: 'keyboard',
    shortDescription: 'Accurate digital documentation, form processing, spreadsheet entry, and speed habits.',
    description:
      'Gain practical proficiency in fast, error-free data entry across forms, spreadsheets, and databases with structured verification and keyboard efficiency.',
    skills: ['Structured form & record entry', 'Spreadsheet formatting & cleanup', 'Accuracy checks & shortcuts', 'Document digitization'],
    idealFor: 'Back-office, administrative, and clerical role seekers',
  },
  {
    id: 'autocad',
    name: 'AutoCAD',
    category: 'Design & Media',
    icon: 'compass',
    shortDescription: '2D drafting, technical blueprints, dimensioning, and precision CAD workflows.',
    description:
      'Learn industry-standard computer-aided drafting commands, layer organization, geometric accuracy, and annotation techniques for engineering and architectural drawings.',
    skills: ['2D drafting & modify tools', 'Layers, blocks & hatching', 'Accurate dimensioning & scaling', 'Plotting & sheet layouts'],
    idealFor: 'Civil, mechanical, electrical, and interior design learners',
    isPopular: true,
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    category: 'Design & Media',
    icon: 'video',
    shortDescription: 'Timeline editing, transitions, audio syncing, color basics, and modern reel workflows.',
    description:
      'Create engaging video stories by learning multi-track timeline editing, cuts, motion graphics titles, sound balancing, and export settings for YouTube and reels.',
    skills: ['Multi-track timeline editing', 'Titles, captions & transitions', 'Audio cleanup & music sync', 'Aspect ratios & export presets'],
    idealFor: 'Creators, social media editors, and media students',
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    category: 'Design & Media',
    icon: 'palette',
    shortDescription: 'Scalable vector graphics, brand icons, typography art, and digital illustration.',
    description:
      'Design crisp, infinitely scalable vector artwork including brand marks, custom icons, vector portraits, and modern editorial illustrations.',
    skills: ['Pen tool & pathfinder mastery', 'Custom icons & brand marks', 'Typography & vector gradients', 'SVG & print asset export'],
    idealFor: 'Brand designers, UI illustrators, and creative students',
  },
  {
    id: 'html-with-css',
    name: 'HTML with CSS',
    category: 'Programming & Tech',
    icon: 'code',
    shortDescription: 'Semantic web structure, responsive layouts, Flexbox, Grid, and modern styling.',
    description:
      'Start your web development journey by building clean, mobile-responsive web pages from scratch using semantic HTML5 elements and modern CSS3 layout systems.',
    skills: ['Semantic HTML5 structure', 'CSS Flexbox & Grid layouts', 'Responsive media queries', 'Forms, cards & UI styling'],
    idealFor: 'Beginners entering web design and frontend development',
    isPopular: true,
  },
  {
    id: 'soft-skills',
    name: 'Soft Skills',
    category: 'Career & BFSI',
    icon: 'message-square',
    shortDescription: 'Workplace communication, interview readiness, confidence building, and professional etiquette.',
    description:
      'Strengthen your spoken communication, body language, resume presentation, and workplace collaboration to stand out confidently during interviews and team interactions.',
    skills: ['Verbal & professional communication', 'Interview preparation & etiquette', 'Presentation confidence', 'Teamwork & time habits'],
    idealFor: 'College students, freshers, and career switchers',
  },
  {
    id: 'office-assistance',
    name: 'Office Assistance',
    category: 'Office & Accounting',
    icon: 'briefcase',
    shortDescription: 'Day-to-day office coordination, email etiquette, digital filing, and admin tools.',
    description:
      'Prepare for modern administrative roles by mastering digital correspondence, scheduling, report compilation, scanning, printing workflows, and office organization.',
    skills: ['Official email & letter drafting', 'Digital records & filing systems', 'Scheduling & coordination tools', 'Practical office utilities'],
    idealFor: 'Aspiring office assistants, receptionists, and coordinators',
  },
  {
    id: 'ai-ml-basics',
    name: 'AI-ML Basics',
    category: 'Programming & Tech',
    icon: 'brain',
    shortDescription: 'Foundational concepts of Artificial Intelligence, Machine Learning, and practical AI tools.',
    description:
      'Understand how modern AI and Machine Learning systems work, explore data-driven thinking, and learn responsible use of contemporary productivity and AI concepts.',
    skills: ['Core AI & ML terminology', 'Supervised vs unsupervised concepts', 'Data thinking & model intuition', 'Practical AI tool literacy'],
    idealFor: 'Curious learners and tech students exploring AI foundations',
  },
  {
    id: 'cyber-security',
    name: 'Cyber Security',
    category: 'Programming & Tech',
    icon: 'shield',
    shortDescription: 'Digital safety, threat awareness, network hygiene, and foundational security practices.',
    description:
      'Learn how to safeguard systems, accounts, and data by understanding common cyber threats, phishing defence, password hygiene, and core security concepts.',
    skills: ['Common threats & social engineering', 'Safe browsing & account protection', 'Network & device security basics', 'Data privacy best practices'],
    idealFor: 'Tech enthusiasts, students, and everyday digital professionals',
  },
  {
    id: 'c-programming',
    name: 'C Programming',
    category: 'Programming & Tech',
    icon: 'terminal',
    shortDescription: 'Core programming logic, variables, loops, functions, arrays, pointers, and problem solving.',
    description:
      'Build rock-solid programming fundamentals with C—covering syntax, control structures, modular functions, arrays, strings, and structured algorithmic thinking.',
    skills: ['Variables, operators & loops', 'Functions & modular coding', 'Arrays, strings & pointers', 'Logical problem solving'],
    idealFor: 'School/college CS students and coding beginners',
  },
  {
    id: 'bfsi',
    name: 'BFSI',
    category: 'Career & BFSI',
    icon: 'landmark',
    shortDescription: 'Banking, Financial Services, and Insurance fundamentals for finance-sector careers.',
    description:
      'Gain practical familiarity with banking operations, customer service workflows, financial products, and insurance terminology suited for entry-level BFSI roles.',
    skills: ['Banking operations & terminology', 'Digital payments & KYC basics', 'Financial & insurance products', 'Customer-facing service readiness'],
    idealFor: 'Commerce graduates and banking/finance job aspirants',
  },
];
