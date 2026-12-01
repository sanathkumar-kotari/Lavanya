export const PROFILE = {
  name: 'Venkata Lavanya Mendu',
  shortName: 'Lavanya Mendu',
  initials: 'VLM',
  role: 'Senior Software Engineer',
  subtitle: 'Software Developer · AI / RAG Engineer',
  experienceYears: '3 Years',
  location: 'Bommanahalli, Bengaluru, Karnataka — 560068',
  shortLocation: 'Bengaluru, India',
  phone: '9701905335',
  phoneHref: 'tel:+919701905335',
  email: 'lavanyamendu17@gmail.com',
  linkedin: 'https://www.linkedin.com/in/venkata-lavanya-mendu-4471052a0',
  objective:
    'Senior Software Engineer with 3 years of experience in web application and backend development, specializing in Python, FastAPI, PHP, Laravel, React, REST APIs, and SQL databases. Focused on building scalable, reliable, and high-quality software solutions and production AI workflows.',
  highlights: [
    { label: 'Experience', value: '3 Yrs', detail: 'Backend, Full-Stack & AI' },
    { label: 'Production Apps', value: '10+', detail: 'Client & Internal Systems' },
    { label: 'Mentorship', value: '3–4', detail: 'Interns Guided' },
    { label: 'Languages', value: '5', detail: 'Multilingual Communicator' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Skills',
  },
  {
    id: 'backend',
    label: 'Languages & Backend',
  },
  {
    id: 'ai',
    label: 'AI / RAG',
  },
  {
    id: 'frontend',
    label: 'Frontend',
  },
  {
    id: 'data-devops',
    label: 'Databases & DevOps',
  },
  {
    id: 'integrations',
    label: 'Integrations & Tools',
  },
];

export const SKILLS = [
  {
    category: 'backend',
    title: 'Programming Languages',
    accent: 'emerald',
    items: ['Python', 'PHP', 'Java', 'JavaScript', 'SQL'],
  },
  {
    category: 'backend',
    title: 'Frameworks & Backend',
    accent: 'cyan',
    items: ['FastAPI', 'Laravel', 'Spring Boot', 'Hibernate', 'REST APIs', 'API Integration', 'JDBC', 'Servlets', 'JSP'],
  },
  {
    category: 'ai',
    title: 'AI & RAG Engineering',
    accent: 'violet',
    items: [
      'Document Processing',
      'Text Chunking',
      'Embeddings',
      'Vector Retrieval',
      'AI Chatbot Integration',
    ],
  },
  {
    category: 'frontend',
    title: 'Frontend Engineering',
    accent: 'sky',
    items: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'data-devops',
    title: 'Databases',
    accent: 'amber',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    category: 'data-devops',
    title: 'DevOps & Infrastructure',
    accent: 'emerald',
    items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'CI/CD', 'Linux', 'Nginx', 'SSL'],
  },
  {
    category: 'integrations',
    title: 'Third-Party Integrations',
    accent: 'rose',
    items: ['PhonePe', 'Cashfree', 'Meta / WhatsApp APIs', 'Google Maps', 'LiveKit'],
  },
  {
    category: 'integrations',
    title: 'Developer Tools',
    accent: 'cyan',
    items: ['Visual Studio Code', 'Postman', 'Eclipse', 'XAMPP'],
  },
];

export const EXPERIENCE = {
  company: 'TOWN CONTACTS TECHNOLOGIES PVT LTD',
  period: '14-03-2024 – Present',
  roleTitle: 'Software Developer | AI Engineer',
  progression: [
    {
      role: 'Software Intern',
      period: '14-03-2024 – 30-06-2024',
      summary: 'Built foundational backend modules, database queries, and internal web workflows.',
    },
    {
      role: 'Junior Software Engineer',
      period: '01-07-2024 – 06-03-2025',
      summary: 'Owned full-stack client deliverables, payment gateways, dashboards, and REST APIs.',
    },
    {
      role: 'Senior Software Engineer',
      period: '07-03-2025 – Present',
      summary: 'Leading AI/RAG architecture, FastAPI & Laravel services, deployments, and mentoring 3–4 interns.',
      current: true,
    },
  ],
  responsibilities: [
    'Developing and maintaining backend applications, FastAPIs, dashboards, chatbot workflows, and database-driven applications using PHP, Laravel, JavaScript, and MySQL.',
    'Delivered 10+ client and internal projects including Dialer, AI Book, AdmissionAnywhere, SVYASA, Kosta Logistics, Webenoid, Project Shelter, Brick Shelter, Sumanahalli, and Hope.',
    'Architected AI Book, an educational AI application for textbook-based Q&A using Python, FastAPI, React, PostgreSQL, document processing, text chunking, embeddings, and vector retrieval.',
    'Developed role-based dashboards and analytics featuring pagination, search, date filters, Excel exports, Google Maps integration, and role-specific notifications.',
    'Integrated PhonePe, Cashfree, Meta/WhatsApp APIs, Google Maps, LiveKit, and other third-party services in production.',
    'Managed Linux, Nginx, SSL, Docker, Git, GitHub, CI/CD pipelines, server deployments, and production support.',
    'Provided technical guidance and mentorship to 3–4 interns while coordinating multiple project timelines and development requirements.',
  ],
};

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI & Chatbots' },
  { id: 'backend', label: 'Dashboards & SaaS' },
  { id: 'payments', label: 'Payments & Web' },
];

export const PROJECTS = [
  {
    id: 'ai-book',
    title: 'AI Book',
    category: 'ai',
    badge: 'AI / RAG Platform',
    tagline: 'Educational AI application for textbook-based Q&A with vector retrieval.',
    description:
      'Built an intelligent educational platform enabling students and educators to query textbooks using natural language. Currently leading backend remodelling toward Python/FastAPI and PostgreSQL with a React frontend.',
    highlights: [
      'Designed end-to-end document processing and intelligent text chunking pipelines',
      'Implemented semantic embeddings and vector retrieval for accurate textbook Q&A',
      'Migrating and scaling backend services to Python, FastAPI, and PostgreSQL with React UI',
    ],
    tech: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Embeddings', 'Vector Retrieval'],
  },
  {
    id: 'dialer',
    title: 'Dialer',
    category: 'backend',
    badge: 'Telecom Workflow',
    tagline: 'Agent-first outbound call routing and uploaded campaign dashboard.',
    description:
      'Engineered an operational dialer dashboard and automated call-routing workflow where outbound calls connect to the agent first and bridge to customers from uploaded campaign lists upon pickup.',
    highlights: [
      'Built agent-first call-routing orchestration before bridging to customer numbers',
      'Supported bulk customer list uploads with campaign management and status tracking',
      'Delivered real-time operational visibility through a dedicated management dashboard',
    ],
    tech: ['PHP', 'Laravel', 'JavaScript', 'MySQL', 'REST APIs', 'LiveKit'],
  },
  {
    id: 'kosta-logistics',
    title: 'Kosta Logistics',
    category: 'backend',
    badge: 'Enterprise Analytics',
    tagline: 'Multi-role logistics dashboards with analytics, Maps, and Excel reporting.',
    description:
      'Developed comprehensive role-based logistics portals tailored to distinct operational teams with high-volume data handling, location tracking, and automated reporting.',
    highlights: [
      'Implemented multi-role access control and role-specific operational views',
      'Built server-side pagination, search, date-range filtering, and Excel export pipelines',
      'Integrated Google Maps and analytics widgets for shipment and route oversight',
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Google Maps', 'JavaScript', 'Excel Export'],
  },
  {
    id: 'webenoid',
    title: 'Webenoid',
    category: 'backend',
    badge: 'Platform & DevOps',
    tagline: 'Chat login/dashboard integration, code restructuring, and server deployments.',
    description:
      'Modernized core application architecture by restructuring codebase modules, integrating unified chat login and dashboard workflows, and owning production Git/server deployments.',
    highlights: [
      'Integrated chat authentication flow directly into the unified application dashboard',
      'Refactored legacy code structures for maintainability and cleaner Git workflows',
      'Owned Linux/Nginx server administration, GitHub pipelines, and production releases',
    ],
    tech: ['PHP', 'JavaScript', 'Git', 'GitHub', 'Linux', 'Nginx', 'CI/CD'],
  },
  {
    id: 'project-shelter',
    title: 'Project Shelter / Brick Shelter',
    category: 'payments',
    badge: 'Donations & Payments',
    tagline: 'Donation & brick-selection workflows with SSL, filters, and payment integration.',
    description:
      'Developed and maintained end-to-end fundraising and brick-sponsorship workflows, backing public donation experiences with administrative dashboards and secure payment processing.',
    highlights: [
      'Built interactive brick-selection and donation checkout workflows',
      'Created admin dashboards with multi-criteria filters and data exports',
      'Configured SSL security and maintained reliable payment-related workflows',
    ],
    tech: ['PHP', 'Laravel', 'MySQL', 'SSL', 'Payment Gateway', 'Exports'],
  },
  {
    id: 'admission-svyasa',
    title: 'AdmissionAnywhere / SVYASA',
    category: 'payments',
    badge: 'Rapid Web Delivery',
    tagline: 'New AdmissionAnywhere platform and full SVYASA website recreation under tight deadlines.',
    description:
      'Executed high-priority web engineering deliveries, building the new AdmissionAnywhere web presence from scratch and faithfully recreating the SVYASA institutional website on schedule.',
    highlights: [
      'Designed and shipped the new AdmissionAnywhere website end-to-end',
      'Recreated the SVYASA website rapidly while maintaining quality under a strict deadline',
      'Ensured responsive layouts and smooth cross-browser performance',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
  },
  {
    id: 'pureberry',
    title: 'Pureberry',
    category: 'ai',
    badge: 'Chatbot & FinTech',
    tagline: 'Automated customer chatbot workflow paired with PhonePe payment integration.',
    description:
      'Combined conversational automation with frictionless digital payments by implementing interactive chatbot flows and integrating the PhonePe payment gateway.',
    highlights: [
      'Developed automated chatbot workflows for user engagement and support',
      'Integrated PhonePe payment gateway with secure callback and transaction handling',
    ],
    tech: ['Chatbot Integration', 'PhonePe API', 'REST APIs', 'PHP', 'JavaScript'],
  },
];

export const ADDITIONAL_CLIENTS = ['Sumanahalli', 'Hope'];

export const EDUCATION = [
  {
    period: '2019 – 2023',
    institution: 'Nannapaneni Venkata Rao College of Engineering & Technology',
    degree: 'B.Tech / Graduation — Computer Science Engineering',
    score: '7.5 CGPA',
  },
  {
    period: '2017 – 2019',
    institution: 'Narayana Junior College, Gollapudi, Vijayawada',
    degree: 'Intermediate — XII Grade',
    score: '9.2 CGPA',
  },
  {
    period: '2016 – 2017',
    institution: 'Sri Nagarjuna English Medium School',
    degree: 'Secondary — X Grade',
    score: '9.5 CGPA',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Java Full Stack Development',
    issuer: 'Palle Technologies',
    duration: 'Under 6 Months Intensive Course',
    skills: ['Java', 'Spring Boot', 'Hibernate', 'JDBC', 'Servlets', 'JSP', 'SQL'],
  },
];

export const LANGUAGES = ['English', 'Telugu', 'Hindi', 'Kannada', 'Tamil'];

export const STRENGTHS = [
  'Teamwork',
  'Dedication towards work',
  'Leadership qualities',
  'Punctuality',
  'Multi-tasking',
  'Quick learner',
];
