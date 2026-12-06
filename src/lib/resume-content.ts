import { certifications, site } from './data';

export const resumeMeta = {
  fileName: 'Md_Jahidul_Islam_CV.pdf',
  portfolioUrl: 'https://jahidbappi.vercel.app',
  /** Public Google Drive folder with the current CV (anyone with the link can view). */
  driveUrl: 'https://drive.google.com/drive/folders/1LGju9LXFnyOCrsplIF7iKeym8g0L4aWG',
};

export type ResumeExperience = {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
};

export type ResumeProject = {
  name: string;
  tech: string;
  bullets: string[];
  link?: string;
};

export type ResumeSkillGroup = {
  label: string;
  skills: string[];
};

export type ResumeEducation = {
  program: string;
  institution: string;
  period: string;
  bullets?: string[];
};

export const resumeSummary =
  'I build responsive React interfaces and Node.js APIs for web applications. I am seeking a full-stack software engineering role where I can develop accessible features, test them thoroughly and maintain them after release.';

export const resumeContact = {
  name: site.fullName,
  displayName: site.name,
  title: 'Full-Stack Developer',
  email: site.social.email,
  github: site.social.github.replace('https://', ''),
  linkedin: site.social.linkedin.replace('https://', ''),
  location: site.social.location,
  portfolio: resumeMeta.portfolioUrl.replace('https://', ''),
};

export type ResumeResearch = {
  title: string;
  role: string;
  venue: string;
  detail: string;
  link?: string;
};

export const resumeResearch: ResumeResearch[] = [
  {
    title: 'A Leakage-Aware Two-Stage Framework for Temporal and Graph-Based Credit Card Fraud Detection',
    role: 'Co-author',
    venue: 'Accepted at ICRPSET 2026, University of Rajshahi, Bangladesh',
    detail: 'LightGBM/XGBoost cascade evaluated chronologically on 555,719 held-out test transactions.',
    link: 'https://github.com/jahidbappi/leakage-aware-credit-card-fraud-detection',
  },
];

/** Strict reverse-chronological: newest role first. */
export const resumeExperience: ResumeExperience[] = [
  {
    role: 'Lead Developer',
    organization: 'Vibeflow Tech',
    period: 'June 2026 – Present',
    bullets: [
      'Software solutions startup developing web, mobile and AI products.',
      'Co-developed AgentDeck, a workspace for managing AI coding agents.',
      'Built responsive React interfaces and Node.js APIs for software listings and catalog management.',
    ],
  },
  {
    role: 'Web Developer',
    organization: 'Client Projects',
    period: 'July 2026 – Present',
    bullets: [
      "Contribute to Dhaka Wholesale's e-commerce platform.",
      "Maintain MotoHub BD's website and deploy production updates on Vercel.",
    ],
  },
  {
    role: 'Mobile App & Game Developer',
    organization: 'Google Play',
    period: 'July 2025 – Present',
    bullets: [
      'Developed and maintain 100+ Android apps and games. Test and upload releases to Google Play with my team and use a shared Excel tracker to keep everyone updated on development progress.',
      'Build React Native and Expo applications, including work for a UK-based startup.',
      'Develop iOS games.',
    ],
  },
];

export const resumeProjects: ResumeProject[] = [
  {
    name: 'SMS Spam Classification',
    tech: 'Natural Language Processing',
    bullets: [
      'Compared 14 model configurations in a team study using text features and word embeddings, with macro-F1 evaluation.',
    ],
    link: 'https://github.com/jahidbappi/sms-spam-classification',
  },
  {
    name: 'TalentBridge Selenium Test Automation',
    tech: 'Software Quality and Testing',
    bullets: ['Automated 15 job portal test cases with Python/Selenium; documented a reproducible search defect.'],
    link: 'https://github.com/jahidbappi/talentbridge-selenium-tests',
  },
  {
    name: 'Project Management Web Application',
    tech: 'Web Technologies',
    bullets: ['Contributed to a PHP/MySQL team app with authentication, workspaces and a Kanban board.'],
    link: 'https://github.com/jahidbappi/Web-Technologies-Project_Group-08',
  },
];

export const resumeSkills: ResumeSkillGroup[] = [
  {
    label: 'UI Development',
    skills: ['Responsive interfaces', 'accessibility', 'usability', 'web and mobile layouts'],
  },
  {
    label: 'Web & Backend',
    skills: ['React', 'Next.js', 'Vite', 'JavaScript', 'TypeScript', 'C#', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Express.js', 'NestJS', 'REST APIs', 'Supabase', 'MySQL'],
  },
  {
    label: 'Mobile',
    skills: ['React Native', 'Expo', 'Android', 'iOS', 'Google Play Console'],
  },
  {
    label: 'AI & Data',
    skills: ['LLMs', 'neural network fundamentals', 'Python', 'NumPy', 'pandas', 'scikit-learn', 'XGBoost'],
  },
  {
    label: 'Testing & Tools',
    skills: ['Automated UI testing (Python, Selenium)', 'GitHub', 'Vercel', 'Microsoft Excel', 'Odoo', 'Trello'],
  },
  {
    label: 'English',
    skills: ['Strong written and spoken communication'],
  },
];

export const resumeEducation: ResumeEducation[] = [
  {
    program: 'Bachelor of Science in Computer Science and Engineering',
    institution: 'American International University-Bangladesh (AIUB)',
    period: '2023 – Present',
    bullets: ['Expected graduation: Spring 2027'],
  },
];

export const resumeActivities = [
  'Upazila Scout Leader (2015)',
  'Red Cross Hygiene Awareness Volunteer (2015)',
  'BdJSO Winner (2018)',
];

/** Reverse-chronological by year; undated certs follow dated entries. */
export const resumeCertifications = [...certifications].sort((a, b) => {
  const yearA = a.year ? Number(a.year) : 0;
  const yearB = b.year ? Number(b.year) : 0;
  return yearB - yearA;
});
