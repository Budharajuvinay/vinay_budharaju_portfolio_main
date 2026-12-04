// ============================================================================
// Centralized, Editable Portfolio Data for Budharaju Vinay
// Update links, images, resume path, projects, and certifications here.
// ============================================================================

export const profileData = {
  monogram: 'BV',
  name: 'Budharaju Vinay',
  headline: 'Building Digital Experiences That Matter.',
  supportingHeadline:
    'Aspiring Full Stack Developer | React.js Developer | Java Developer',
  heroKicker: "Hi, I'm",
  heroIntro:
    'Computer Science graduate crafting responsive web applications with React.js, Java, and clean engineering principles.',
  typingRoles: [
    'Full Stack Developer',
    'React.js Developer',
    'Java Developer',
    'MERN Developer',
  ],
  location: 'Srikalahasti, Tirupati District, Andhra Pradesh, India',
  shortLocation: 'Andhra Pradesh, India',
  email: 'budharajuvinay@gmail.com',
  phone: '+91-6301251669',
  githubUsername: 'Budharajuvinay',
  // Replace or update social links & asset paths as needed
  socialLinks: {
    github: 'https://github.com/Budharajuvinay',
    linkedin: 'https://www.linkedin.com/in/budharaju-vinay',
    leetcode: 'https://leetcode.com/u/budharajuvinay123',
    email: 'mailto:budharajuvinay@gmail.com',
  },
  assets: {
    profileImage: '/assets/aistudio/Budharaju_Vinay_76e9603a.png',
    resumePdf: '/assets/aistudio/resume__1__0a04c04f.pdf',
    // Paste your public Google Drive resume link here when available;
    // defaults to opening the hosted PDF resume in a new tab.
    resumeViewUrl: '/assets/aistudio/resume__1__0a04c04f.pdf',
    resumeDownloadFilename: 'Budharaju_Vinay_Resume.pdf',
  },
};

export const navigationLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const aboutData = {
  paragraphs: [
    "I'm Budharaju Vinay, a Computer Science and Engineering graduate from Sri Sai Ram Institute of Technology (7.87 CGPA) with a strong focus on building responsive web applications and reliable software.",
    'Through internships at Code Tech IT Solutions and Makos Infotech Private Limited, I gained practical experience delivering e-commerce interfaces, job portal views, and reusable React.js and JavaScript components across mobile and desktop viewports.',
    'Alongside frontend engineering, I hold a First Class Core Java credential from L&T EduTech, work with Node.js, Express.js, and SQL, and regularly practice data structures and problem solving on LeetCode.',
  ],
  highlights: [
    'Frontend UI engineering with React.js, JavaScript, HTML5, and CSS3',
    'Object-oriented programming and backend fundamentals in Core Java',
    'Full-stack workflows with Node.js, Express.js, REST APIs, and SQL',
    'Applied computer vision projects including Safety Scout (CNN & YOLO)',
  ],
  quickFacts: [
    {
      label: 'Education',
      value: 'B.E. Computer Science & Engineering (7.87 CGPA)',
    },
    {
      label: 'Primary Focus',
      value: 'Full Stack, React.js & Java Development',
    },
    {
      label: 'Internships',
      value: 'Code Tech IT Solutions · Makos Infotech',
    },
    {
      label: 'Location',
      value: 'Srikalahasti, Andhra Pradesh, India',
    },
  ],
  stats: [
    {
      id: 'internships',
      targetNumber: 2,
      suffix: '+',
      label: 'Completed Tech Internships',
    },
    {
      id: 'projects',
      targetNumber: 5,
      suffix: '+',
      label: 'Web & AI Engineering Projects',
    },
    {
      id: 'stack',
      displayText: 'React + Java',
      label: 'Core Engineering Focus',
    },
    {
      id: 'events',
      targetNumber: 10,
      suffix: '+',
      label: 'College Tech Events Organized',
    },
  ],
};

// Ordered most recent first
export const educationData = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering – Computer Science and Engineering',
    institution: 'Sri Sai Ram Institute of Technology, Chennai',
    period: '2022 – 2026',
    metric: 'CGPA: 7.87',
    status: 'Undergraduate Degree',
  },
  {
    id: 'intermediate-mpc',
    degree: 'Intermediate (12th – Mathematics, Physics & Chemistry)',
    institution: 'Vamsi Junior College, Srikalahasti',
    period: '2020 – 2022',
    metric: 'GPA: 86.7%',
    status: 'Higher Secondary',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (10th Grade)',
    institution: 'Sri Swamy Vivekananda E.M. High School, Srikalahasti',
    period: '2020',
    metric: 'GPA: 99.9%',
    status: 'Secondary School',
  },
];

// Internship Experience — placed immediately after Education
export const experienceData = [
  {
    id: 'codetech-intern',
    role: 'Full Stack Web Development Intern',
    company: 'Code Tech IT Solutions',
    duration: '25 February 2025 – 25 April 2025 · 8 Weeks',
    location: 'Virtual / Hyderabad',
    type: 'Internship',
    description:
      'Completed an 8-week full-stack web development internship delivering responsive web applications and e-commerce workflows under senior engineering mentorship.',
    highlights: [
      'Built responsive web interfaces and e-commerce product & cart workflows',
      'Designed and deployed a personal portfolio application using modern web workflows',
    ],
  },
  {
    id: 'makos-intern',
    role: 'Frontend Developer Intern',
    company: 'Makos Infotech Private Limited',
    duration: '03 June 2024 – 26 June 2024',
    location: 'Chennai, Tamil Nadu',
    type: 'Internship',
    description:
      'Built production-style frontend views and interactive UI components with an emphasis on layout structure, accessibility, and cross-device responsiveness.',
    highlights: [
      'Developed a job portal interface using HTML5, CSS3, and JavaScript',
      'Applied responsive design principles and debugging workflows across screen sizes',
    ],
  },
  {
    id: 'iic-ed-leadership',
    role: 'IIC Student Ambassador & ED Club Coordinator',
    company: 'Sri Sai Ram Institute of Technology',
    duration: '2022 – 2026 · College',
    location: 'Chennai, Tamil Nadu',
    type: 'Leadership & Innovation',
    description:
      'Served as an IIC Student Ambassador and ED Club Coordinator during college, organizing campus innovation initiatives and technical programs.',
    highlights: [
      'Organized 10+ campus technical and innovation events for student cohorts',
      'Coordinated entrepreneurship and startup awareness activities through the ED Club',
    ],
  },
];

// Configurable project list — first 3 show by default; remaining appear under "View More".
export const projectsData = [
  {
    id: 'urban-cart',
    title: 'Urban Cart – E-Commerce Web Application',
    tagline: 'Everything You Need, Just a Cart Away.',
    category: 'Web Development',
    visualTheme: 'urbancart',
    role: 'Frontend Developer',
    description:
      'A modern e-commerce web application designed to provide users with a seamless online shopping experience across desktop and mobile viewports.',
    techStack: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Structured product browsing & discovery grid',
      'Detailed product view and responsive layout',
      'Interactive shopping cart state management',
      'Clean, modern storefront UI architecture',
    ],
    githubUrl: 'https://github.com/Budharajuvinay',
    liveDemoUrl: '',
    demoLabel: 'Deployment / Demo',
    placeholderNote:
      'Add the exact Urban Cart repository and live deployment URL in src/data/portfolioData.js once deployed.',
  },
  {
    id: 'ecopuls',
    title: 'ECOPULS – Sustainable Innovation',
    tagline: 'Eco-friendly coir fibre packaging engineered for real-world impact.',
    category: 'Sustainability & Prototype',
    visualTheme: 'ecopuls',
    role: 'Product Innovation & Prototype',
    description:
      'An eco-friendly innovation initiative focused on manufacturing sustainable gunny bags using natural coir fibre as an alternative to conventional packaging materials.',
    techStack: [
      'Product Innovation',
      'Mechanical Process Development',
      'Automation',
    ],
    features: [
      'Sustainable coir fibre-based packaging innovation',
      'Prototype development supported by NIDHI PRAYAS grant',
      'Creation of rural employment opportunities',
      'Recognized at national startup ecosystems & bootcamps',
    ],
    githubUrl: 'https://github.com/Budharajuvinay',
    liveDemoUrl: '',
    demoLabel: 'Venture Video / Deck',
    placeholderNote:
      'ECOPULS is a sustainable product venture. Add a product showcase video or venture URL in src/data/portfolioData.js when published.',
  },
  {
    id: 'react-ecommerce',
    title: 'E-Commerce Web Application (REST API)',
    tagline: 'Dynamic product catalog powered by React Hooks and REST APIs.',
    category: 'Web Development',
    visualTheme: 'ecommerce-api',
    role: 'React.js Developer',
    description:
      'A responsive React.js web application featuring reusable UI components, dynamic REST API product fetching, search and filtering workflows, and stateful cart controls.',
    techStack: ['React.js', 'JavaScript', 'REST APIs', 'HTML5', 'CSS3'],
    features: [
      'Dynamic product listing fetched via REST APIs',
      'Real-time search, category filtering, and sorting',
      'Add, remove, and quantity management in shopping cart',
      'Modular React Hooks state and UI interaction handling',
    ],
    githubUrl: 'https://github.com/Budharajuvinay',
    liveDemoUrl: '',
    demoLabel: 'Deployment / Demo',
    placeholderNote:
      'Add your deployed preview URL and exact repository path in src/data/portfolioData.js under "react-ecommerce".',
  },
  {
    id: 'safety-scout',
    title: 'Safety Scout – Video-Based Incident Detection',
    tagline: 'Computer vision pipeline for detecting incidents from video feeds.',
    category: 'AI & Engineering',
    visualTheme: 'safety-scout',
    role: 'Developer',
    description:
      'An applied deep learning project focused on detecting safety incidents from video streams using Convolutional Neural Networks (CNN) and YOLO object detection.',
    techStack: ['Python', 'CNN', 'YOLO', 'Computer Vision'],
    features: [
      'Frame-by-frame video stream processing',
      'Object & anomaly detection with YOLO and CNN',
      'Designed for practical safety monitoring scenarios',
      'Structured engineering documentation and testing',
    ],
    githubUrl: 'https://github.com/Budharajuvinay',
    liveDemoUrl: '',
    demoLabel: 'Demo Video',
    placeholderNote:
      'Add the Safety Scout GitHub repository URL and demo video link in src/data/portfolioData.js when published.',
  },
  {
    id: 'job-portal',
    title: 'Job Portal Web Interface',
    tagline: 'Responsive candidate & job listing interface built during internship.',
    category: 'Web Development',
    visualTheme: 'job-portal',
    role: 'Frontend Developer Intern',
    description:
      'A responsive job portal interface developed during the Makos Infotech internship, focusing on structured listings, intuitive candidate navigation, and cross-device usability.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    features: [
      'Clean job listing cards with clear role metadata',
      'Interactive UI filtering and search controls',
      'Mobile-first responsive layout across viewports',
      'Built under real-world internship engineering workflows',
    ],
    githubUrl: 'https://github.com/Budharajuvinay',
    liveDemoUrl: '',
    demoLabel: 'Deployment / Demo',
    placeholderNote:
      'Add the Job Portal repository and live preview link in src/data/portfolioData.js under "job-portal".',
  },
];

export const skillsData = [
  {
    id: 'languages',
    index: '01',
    category: 'Programming Languages',
    subtitle: 'Core language foundations & semantic web authoring',
    skills: [
      {
        id: 'java',
        name: 'Java',
        level: 'Intermediate',
        focus: 'OOP & Backend Logic',
        brandRgb: '248, 152, 32',
        span: 7,
        proof: 'L&T EduTech Full Stack – Core Java (First Class) & DSA logic on LeetCode.',
      },
      {
        id: 'html5',
        name: 'HTML5',
        level: 'Intermediate',
        focus: 'Semantic Structure',
        brandRgb: '227, 79, 38',
        span: 5,
        proof: 'Accessible landmarks & semantic markup across all internship and personal web builds.',
      },
      {
        id: 'css3',
        name: 'CSS3',
        level: 'Intermediate',
        focus: 'Grid, Flex & Themes',
        brandRgb: '56, 189, 248',
        span: 5,
        proof: 'Bespoke responsive Grid/Flex architecture and dual-theme design systems.',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        level: 'Intermediate',
        focus: 'ES6+ & Async Flows',
        brandRgb: '247, 223, 30',
        span: 7,
        proof: 'Powers interactive state, REST fetching, and DOM behavior in Urban Cart & Job Portal.',
      },
    ],
  },
  {
    id: 'frameworks',
    index: '02',
    category: 'Frameworks & Libraries',
    subtitle: 'Component UI & full-stack runtime ecosystem',
    skills: [
      {
        id: 'react',
        name: 'React.js',
        level: 'Intermediate',
        focus: 'Hooks & SPA Architecture',
        brandRgb: '97, 218, 251',
        span: 7,
        proof: 'Built Urban Cart, dynamic REST API storefront filtering, and modular SPAs.',
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        level: 'Learning',
        focus: 'Server Runtime',
        brandRgb: '104, 160, 99',
        span: 5,
        proof: 'Applied during Code Tech 8-week Full Stack Web Development internship.',
      },
      {
        id: 'express',
        name: 'Express.js',
        level: 'Learning',
        focus: 'REST Routing & APIs',
        brandRgb: '148, 163, 184',
        span: 5,
        proof: 'Structured middleware and REST API endpoints for full-stack workflows.',
      },
    ],
  },
  {
    id: 'databases',
    index: '03',
    category: 'Databases',
    subtitle: 'Structured data modeling & relational querying',
    skills: [
      {
        id: 'sql',
        name: 'SQL',
        level: 'Beginner',
        focus: 'Relational Queries',
        brandRgb: '56, 189, 248',
        span: 6,
        proof: 'Structured SELECT, JOIN, and filtering queries for relational data workflows.',
      },
      {
        id: 'dbms',
        name: 'DBMS',
        level: 'Intermediate',
        focus: 'Schemas & Integrity',
        brandRgb: '168, 85, 247',
        span: 6,
        proof: 'Normalization, primary/foreign keys, and core B.E. CSE database architecture.',
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        level: 'Learning',
        focus: 'NoSQL Document Store',
        brandRgb: '71, 162, 72',
        span: 6,
        proof: 'Document-based NoSQL schemas and MERN stack data persistence.',
      },
    ],
  },
  {
    id: 'tools',
    index: '04',
    category: 'Development & Deployment Tools',
    subtitle: 'Authoring, version control & cloud shipping',
    skills: [
      {
        id: 'vscode',
        name: 'VS Code',
        level: 'Intermediate',
        focus: 'Primary IDE',
        brandRgb: '0, 122, 204',
        span: 4,
        proof: 'Daily authoring, debugging, and ESLint/Prettier workspace workflows.',
      },
      {
        id: 'git',
        name: 'Git',
        level: 'Intermediate',
        focus: 'Branching & History',
        brandRgb: '240, 80, 50',
        span: 4,
        proof: 'Feature branching, clean commits, and version tracking across all repositories.',
      },
      {
        id: 'github',
        name: 'GitHub',
        level: 'Intermediate',
        focus: 'Repos & Collaboration',
        brandRgb: '148, 163, 184',
        span: 4,
        proof: 'Open-source project hosting, code reviews, and live contribution activity.',
      },
      {
        id: 'npm',
        name: 'npm',
        level: 'Intermediate',
        focus: 'Package Management',
        brandRgb: '203, 56, 55',
        span: 5,
        proof: 'Managing React, Vite, and build scripts cleanly across frontend projects.',
      },
      {
        id: 'vercel',
        name: 'Vercel',
        level: 'Deployment',
        focus: 'Production Hosting',
        brandRgb: '34, 211, 238',
        span: 7,
        proof: 'Continuous production builds and fast edge hosting for personal web apps.',
      },
    ],
  },
];

// Editable Certifications Array — update thumbnailImage & certificateUrl with verified assets/links.
export const certificationsData = [
  {
    id: 'lt-edutech-java',
    name: 'Full Stack – Core Java (First Class)',
    issuer: 'L&T EduTech',
    issuerShort: 'L&T',
    thumbnailTheme: 'java',
    thumbnailImage: '',
    certificateUrl: '',
  },
  {
    id: 'web-dev-bootcamp',
    name: 'Web Development Bootcamp (HTML, CSS & JavaScript)',
    issuer: 'Bootcamp Program',
    issuerShort: 'WD',
    thumbnailTheme: 'webdev',
    thumbnailImage: '',
    certificateUrl: '',
  },
  {
    id: 'custom-cert-slot',
    name: 'Additional Certification (Editable Slot)',
    issuer: 'Issuing Organization',
    issuerShort: 'CS',
    thumbnailTheme: 'custom',
    thumbnailImage: '',
    certificateUrl: '',
  },
];
