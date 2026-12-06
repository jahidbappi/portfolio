export const site = {
  name: 'Jahid Bappi',
  fullName: 'Md. Jahidul Islam',
  title: 'Full-Stack Developer',
  tagline: 'Problem first. Code second.',
  description:
    'Lead Developer at Vibeflow Tech. I build responsive React interfaces and Node.js APIs, and with my team I maintain 100+ Android apps and games on Google Play.',
  githubUsername: 'jahidbappi',
  profileImage: '/assets/profile.jpg',
  resumeUrl: '/resume',
  social: {
    github: 'https://github.com/jahidbappi',
    linkedin: 'https://linkedin.com/in/jahidbappi',
    email: 'jahidcric2000@gmail.com',
    medium: 'https://medium.com/@jahidcric2000',
    twitter: 'https://twitter.com/jahidbappi_',
    location: 'Dhaka, Bangladesh',
  },
  availability: 'Open to full-time software engineering roles',
};

/** Static display values for hero GitHub metrics (portfolio-facing). */
export const heroGitHubStats = {
  repos: '20+',
  stars: '0',
} as const;

export const aboutBento = [
  {
    id: 'who',
    index: '01',
    title: 'Who I am',
    body: 'Full-stack developer from Dhaka and Lead Developer at Vibeflow Tech. UI is my strongest area: I like interfaces that are clear, responsive and accessible.',
    span: 'md:col-span-4',
    featured: true,
  },
  {
    id: 'mission',
    index: '02',
    title: 'What I want next',
    body: 'A full-stack software engineering role where I can build accessible features, test them thoroughly and maintain them after release.',
    span: 'md:col-span-2',
  },
  {
    id: 'stack',
    index: '03',
    title: 'Core stack',
    body: 'React, Next.js, TypeScript, Node.js, NestJS, Supabase and MySQL, deployed on Vercel.',
    span: 'md:col-span-2',
  },
  {
    id: 'education',
    index: '04',
    title: 'Education',
    body: 'B.Sc. in Computer Science and Engineering at AIUB. Coursework complete, internship remaining, graduating Spring 2027.',
    span: 'md:col-span-2',
  },
  {
    id: 'ai',
    index: '05',
    title: 'AI & research',
    body: 'Co-developed AgentDeck, a workspace for AI coding agents, and co-authored a fraud-detection paper accepted at ICRPSET 2026, where I worked on model selection and methodology.',
    span: 'md:col-span-2',
  },
  {
    id: 'mobile',
    index: '06',
    title: 'Mobile development',
    body: 'Since July 2025, my team and I have built and maintained 100+ Android apps and games on Google Play. I test and upload releases, build React Native and Expo apps, and develop iOS games.',
    span: 'md:col-span-6',
  },
];

export const skillGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    summary: 'Interfaces & interaction',
    skills: ['React', 'Next.js', 'Vite', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5 & CSS3', 'Accessibility'],
  },
  {
    id: 'backend',
    label: 'Backend',
    summary: 'APIs & data layers',
    skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'Supabase', 'MySQL', 'C#'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    summary: 'Apps & games',
    skills: ['React Native', 'Expo', 'Android', 'iOS', 'Google Play Console'],
  },
  {
    id: 'ai',
    label: 'AI & Data',
    summary: 'ML & LLM work',
    skills: ['LLMs', 'Neural network fundamentals', 'Python', 'NumPy', 'pandas', 'scikit-learn', 'XGBoost'],
  },
  {
    id: 'tools',
    label: 'Testing & Tools',
    summary: 'Quality & delivery',
    skills: ['Selenium (Python)', 'GitHub', 'Vercel', 'Microsoft Excel', 'Odoo', 'Trello'],
  },
];

export type ProjectCaseStudy = {
  slug: string;
  name: string;
  category: 'web' | 'ai' | 'mobile' | 'research' | 'testing';
  featured?: boolean;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  github?: string;
  live?: string;
  play?: string;
  image: string;
  imageAlt: string;
};

export const featuredProject: ProjectCaseStudy = {
  slug: 'agentdeck',
  name: 'AgentDeck',
  category: 'ai',
  featured: true,
  problem:
    'Developers running several AI coding agents at once lose track of which agent is working, idle or waiting for them.',
  solution:
    'Co-developed AgentDeck at Vibeflow Tech, a workspace for managing AI coding agents. I worked on the interface, AI usage features, notes, multi-account collaboration and remote control from a phone.',
  impact:
    'Presented at the Bangladesh AI Business Summit 2026. Available for Windows, macOS and Linux, with an Android remote app.',
  tech: ['React', 'TypeScript', 'Node.js', 'AI agents'],
  live: 'https://vibeflow.tech/agentdeck',
  image: '/assets/projects/agentdeck.jpg',
  imageAlt: 'AgentDeck landing page on vibeflow.tech',
};

export const projects: ProjectCaseStudy[] = [
  featuredProject,
  {
    slug: 'fraud-detection-research',
    name: 'Leakage-Aware Fraud Detection (ICRPSET 2026)',
    category: 'research',
    problem: 'Many fraud-detection results look strong because future transactions leak into training.',
    solution:
      'Co-authored a leakage-aware two-stage framework for temporal and graph-based credit card fraud detection. My part was model selection and methodology; we evaluated a LightGBM/XGBoost cascade chronologically on 555,719 held-out test transactions.',
    impact: 'Accepted at ICRPSET 2026, University of Rajshahi.',
    tech: ['Python', 'LightGBM', 'XGBoost', 'Research'],
    github: 'https://github.com/jahidbappi/leakage-aware-credit-card-fraud-detection',
    image: '/assets/projects/kiln.png',
    imageAlt: 'Fraud detection research',
  },
  {
    slug: 'dhaka-wholesale',
    name: 'Dhaka Wholesale',
    category: 'web',
    problem: 'A wholesale store needed an online storefront customers can search and order from.',
    solution:
      "Contributed to Dhaka Wholesale's Next.js storefront and NestJS REST API, including search, categories, product pages and cart workflows.",
    impact: 'Live e-commerce platform at dhakawholesale.com.',
    tech: ['Next.js', 'NestJS', 'REST API'],
    live: 'https://dhakawholesale.com/',
    image: '/assets/projects/dhaka-wholesale.jpg',
    imageAlt: 'Dhaka Wholesale storefront',
  },
  {
    slug: 'motohub-bd',
    name: 'MotoHub BD',
    category: 'web',
    problem: 'A motorcycle business needed its website kept current.',
    solution: "Maintain MotoHub BD's website and deploy production updates on Vercel.",
    impact: 'Live client site.',
    tech: ['Web', 'Vercel'],
    live: 'https://motohub-bd.vercel.app/',
    image: '/assets/projects/motohub.jpg',
    imageAlt: 'MotoHub BD website',
  },
  {
    slug: 'vibeflow',
    name: 'VibeFlow Software Listings',
    category: 'web',
    problem: 'Vibeflow Tech needed a place to list and sell its software products.',
    solution:
      'Built responsive React interfaces and Node.js APIs for software listings and catalog management.',
    impact: 'Live at vibeflow.tech.',
    tech: ['React', 'Node.js', 'Vercel'],
    github: 'https://github.com/jahidbappi/VibeFlow',
    live: 'https://vibeflow.tech',
    image: '/assets/projects/vibeflow.png',
    imageAlt: 'VibeFlow website',
  },
  {
    slug: 'sms-spam',
    name: 'SMS Spam Classification',
    category: 'ai',
    problem: 'Spam filters need fair comparisons between text features and models.',
    solution:
      'In a team NLP study, compared 14 model configurations using text features and word embeddings, with macro-F1 evaluation.',
    impact: 'Reproducible notebooks with validation-based model selection and error analysis.',
    tech: ['Python', 'scikit-learn', 'NLP'],
    github: 'https://github.com/jahidbappi/sms-spam-classification',
    image: '/assets/projects/kiln.png',
    imageAlt: 'SMS spam classification study',
  },
  {
    slug: 'talentbridge',
    name: 'TalentBridge Test Automation',
    category: 'testing',
    problem: 'A job portal needed repeatable checks of its main user flows.',
    solution: 'Automated 15 job-portal test cases with Python and Selenium and documented a reproducible search defect.',
    impact: 'Software Quality and Testing course project.',
    tech: ['Python', 'Selenium'],
    github: 'https://github.com/jahidbappi/talentbridge-selenium-tests',
    image: '/assets/projects/kiln.png',
    imageAlt: 'TalentBridge Selenium tests',
  },
  {
    slug: 'project-management-app',
    name: 'Project Management Web App',
    category: 'web',
    problem: 'A team project needed a working project-management tool.',
    solution: 'Contributed to a PHP/MySQL team app with authentication, workspaces and a Kanban board.',
    impact: 'Web Technologies course project.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    github: 'https://github.com/jahidbappi/Web-Technologies-Project_Group-08',
    image: '/assets/projects/kiln.png',
    imageAlt: 'Project management web app',
  },
  {
    slug: 'kiln-ml',
    name: 'Kiln',
    category: 'ai',
    problem: 'Comparing classical and deep models fairly needs one reproducible harness.',
    solution: 'Personal ML benchmark platform: a Python CLI, evaluation tracks for sklearn, Keras and YOLO models, and a Next.js results site.',
    impact: 'Live leaderboards at kiln-ml.vercel.app.',
    tech: ['Python', 'scikit-learn', 'Keras', 'YOLO', 'Next.js'],
    github: 'https://github.com/jahidbappi/kiln-ml',
    live: 'https://kiln-ml.vercel.app',
    image: '/assets/projects/kiln.png',
    imageAlt: 'Kiln ML benchmark leaderboards dashboard',
  },
  {
    slug: 'iris',
    name: 'Iris',
    category: 'ai',
    problem: 'Trying voice and vision AI together usually needs a cloud-only setup.',
    solution: 'Personal project: a real-time voice and vision AI studio with Next.js, the Web Speech API and local Ollama models.',
    impact: 'Live at iris-puce.vercel.app.',
    tech: ['Next.js', 'TypeScript', 'Ollama'],
    github: 'https://github.com/jahidbappi/iris',
    live: 'https://iris-puce.vercel.app',
    image: '/assets/projects/kiln.png',
    imageAlt: 'Iris multimodal AI studio',
  },
];

export const mobileGroups = [
  {
    id: 'business',
    label: 'Business & Service',
    projects: [
      { name: 'Primepick Traders', play: 'https://play.google.com/store/apps/details?id=com.primepicktradersltd.primepicktraders' },
      { name: 'Ditto Coffee', play: 'https://play.google.com/store/apps/details?id=com.dittocoffeemanchesterlimited.dittocoffee' },
      { name: 'Kouakio LTD', play: 'https://play.google.com/store/apps/details?id=com.kouakioltd.kouakiohealth' },
      { name: 'PRIMEPICK Delivery', play: 'https://play.google.com/store/apps/details?id=com.primepicktradersltd.primepickdelivery' },
      { name: 'Noyan Wholesale', play: 'https://play.google.com/store/apps/details?id=com.noyanlimited.noyanwholesale' },
      { name: 'DORL Cars', play: 'https://play.google.com/store/apps/details?id=com.dickensofwrexhamlimited.dorlcars' },
      { name: 'CDM Music', play: 'https://play.google.com/store/apps/details?id=com.cdmmusiclimited.cdmmusic' },
      { name: 'Aurelio Decor', play: 'https://play.google.com/store/apps/details?id=com.goldenblindsltd.aureliodecor' },
      { name: 'Baseonix', play: 'https://play.google.com/store/apps/details?id=com.archibaseltd.baseonix' },
      { name: 'Solvify', play: 'https://play.google.com/store/apps/details?id=com.hhsolutionsltd.solvofy' },
    ],
  },
  {
    id: 'utility',
    label: 'Utilities',
    projects: [
      { name: 'Antivirus Spark', play: 'https://play.google.com/store/apps/details?id=com.avsparklabs.mobile.sec' },
      { name: 'Hypno Clock', play: 'https://play.google.com/store/apps/details?id=com.app.hypnoclock' },
    ],
  },
];

/** Featured apps shown in the Mobile Apps section. */
export const mobileAppCount = mobileGroups.reduce((sum, group) => sum + group.projects.length, 0);

/** Total live Play Store apps and games (matches the CV). */
export const playStoreAppCount = 100;

export const timeline = [
  {
    year: 'Jun 2026 — Present',
    type: 'work',
    title: 'Lead Developer · Vibeflow Tech',
    description:
      'Co-developed AgentDeck, a workspace for managing AI coding agents, and presented it at the Bangladesh AI Business Summit 2026. Built responsive React interfaces and Node.js APIs for software listings and catalog management.',
    tags: ['React', 'Node.js', 'AI agents'],
  },
  {
    year: 'Jul 2026 — Present',
    type: 'work',
    title: 'Web Developer · Client Projects',
    description:
      "Contribute to Dhaka Wholesale's Next.js storefront and NestJS API (search, categories, product pages, cart). Maintain MotoHub BD's website and deploy production updates on Vercel.",
    tags: ['Next.js', 'NestJS', 'Vercel'],
  },
  {
    year: '2026',
    type: 'research',
    title: 'Co-author · ICRPSET 2026',
    description:
      'A Leakage-Aware Two-Stage Framework for Temporal and Graph-Based Credit Card Fraud Detection, accepted at ICRPSET 2026, University of Rajshahi. My contribution: model selection and methodology.',
    tags: ['LightGBM', 'XGBoost', 'Research'],
  },
  {
    year: 'Jul 2025 — Present',
    type: 'work',
    title: 'Mobile App & Game Developer',
    description:
      'Developed and maintain 100+ Android apps and games. I test and upload releases to Google Play with my team, build React Native and Expo apps (including work for a UK-based startup), and develop iOS games.',
    tags: ['React Native', 'Expo', 'Google Play', 'iOS'],
  },
  {
    year: '2023 — Present',
    type: 'education',
    title: 'B.Sc. CSE · AIUB',
    description:
      'Computer Science and Engineering at American International University-Bangladesh. Coursework complete; expected graduation Spring 2027.',
    tags: ['Algorithms', 'Databases', 'Software Engineering'],
  },
  {
    year: '2015 — 2018',
    type: 'activity',
    title: 'Activities',
    description:
      'Upazila Scout Leader (2015), Red Cross Hygiene Awareness Volunteer (2015) and BdJSO Winner (2018).',
    tags: ['Leadership', 'Volunteering'],
  },
];

export type Certification = {
  title: string;
  provider: string;
  year?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    title: 'Master ChatGPT: Transform Your Life With AI Chatbots',
    provider: 'Dhruv Rathee Academy',
    year: '2025',
    url: 'https://academy.dhruvrathee.com/chatgpt',
  },
  {
    title: '100 Days of Code: The Complete Python Pro Bootcamp',
    provider: 'Udemy',
    year: '2024',
    url: 'https://www.udemy.com/course/100-days-of-code/?couponCode=MT260622G1',
  },
  {
    title: 'CS50: Introduction to Computer Science',
    provider: 'Harvard University',
    year: '2023',
    url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science',
  },
  {
    title: 'Terence Tao Teaches Mathematical Thinking',
    provider: 'MasterClass',
    year: '2022',
    url: 'https://www.masterclass.com/classes/terence-tao-teaches-mathematical-thinking',
  },
];
