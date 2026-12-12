export const PROFILE = {
  name: 'Gokul Pavithran',
  shortName: 'GP',
  greeting: "Hello, I'm",
  title: 'Aspiring IT Professional',
  heroTagline: 'Aspiring Professional',
  location: 'Kannur, Kerala, India',
  email: 'gokulpavithran228@gmail.com',
  phone: '+91 7012697413',
  linkedin: 'https://www.linkedin.com/in/gokul-pavithran-99a519252',
  github: 'https://github.com/ProjectShareNow',
  profileImage: '/images/gokul-formal-portrait.jpg',
  resumePath: '/resume/Gokul_Pavithran_Resume.pdf',
  resumeFileName: 'Gokul_Pavithran_Resume.pdf',
  heroSummary:
    'Driven by curiosity and a passion for innovation, I enjoy exploring new technologies, developing creative ideas, and building practical solutions to real-world challenges. Always eager to learn, adapt, and grow through new experiences.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_DATA = {
  heading: 'A Little About My Journey',
  description:
    'I am Gokul Pavithran, a Computer Science graduate currently pursuing my MCA at the College of Engineering Thalassery. With a genuine passion for technology and innovation, I enjoy exploring new ideas, working on creative projects, and discovering how technology can make everyday tasks easier. My academic journey has helped me develop a foundation in programming, application development, web technologies, and problem-solving. I am always enthusiastic about learning new skills, experimenting with different technologies, and turning practical ideas into meaningful solutions. I believe every project and learning experience is an opportunity to improve, grow, and move forward in the ever-evolving world of technology.',
  highlights: [
    {
      title: 'Academic Foundation',
      description:
        'Pursuing MCA after earning a BSc in Computer Science (82%, Top 10 Rank Holder) with strong grounding in OOP and core computing concepts.',
      icon: 'GraduationCap',
    },
    {
      title: 'Application Development',
      description:
        'Hands-on experience building cross-platform mobile and web apps with Flutter, Dart, Firebase Authentication, and Cloud Firestore.',
      icon: 'Smartphone',
    },
    {
      title: 'Structured Problem Solving',
      description:
        'Combines system design artifacts like DFD and ER diagrams with real-time database architecture to solve everyday campus and utility needs.',
      icon: 'Layers',
    },
    {
      title: 'Continuous Learning',
      description:
        'Actively expanding skills across web development, Python, databases, and foundational AI concepts through courses and hands-on builds.',
      icon: 'Sparkles',
    },
  ],
};

export const SKILLS = [
  'Python',
  'Java',
  'C',
  'C++',
  'Dart',
  'JavaScript',
  'HTML',
  'CSS',
  'Responsive UI Basics',
  'Flutter',
  'Cloud Firestore',
  'Firebase Authentication',
  'Firebase Storage',
  'MySQL Basics',
  'Cloudinary',
  'Git',
  'GitHub',
  'VS Code',
  'Android Studio',
  'OOP Principles',
];

export const PROJECTS = [
  {
    id: 'borrownow',
    title: 'BorrowNow',
    subtitle: 'A Smart College Item Borrowing and Lending Platform',
    role: 'Mobile & Web Developer',
    timeline: 'Jul 2026 – Nov 2026',
    featured: true,
    previewVariant: 'borrownow',
    description:
      'A college-focused platform that allows students to list, discover, and borrow useful academic and everyday essentials—such as chargers, lab equipment, helmets, calculators, and books—with instant owner request approvals.',
    technologies: [
      'Flutter',
      'Dart',
      'Firebase Authentication',
      'Cloud Firestore',
      'Cloudinary',
      'Git',
    ],
    overview: {
      whatItIs:
        'BorrowNow is a cross-platform campus sharing application built with Flutter, Dart, and Firebase that enables students to list, browse, and borrow academic and everyday essentials.',
      whyDeveloped:
        'Developed to create an organized, campus-specific peer-to-peer lending workflow where students can share useful items rather than letting resources sit unused.',
      problemSolved:
        'Solves the inconvenience students face when they need short-term access to chargers, lab equipment, helmets, scientific calculators, or reference books without having to purchase them for temporary use.',
      intendedUsers:
        'College students looking either to lend spare academic essentials or to discover and borrow items securely from peers on campus.',
    },
    features: [
      {
        title: 'Cross-Platform Campus Catalog',
        description:
          'Clean Flutter and Dart interface allowing students to list available items and browse shared campus essentials across college.',
        icon: 'Smartphone',
      },
      {
        title: 'Real-Time Item Listings',
        description:
          'Connected to Cloud Firestore so available academic supplies and listing changes update in real time.',
        icon: 'RefreshCw',
      },
      {
        title: 'Instant Owner Request Approvals',
        description:
          'Allows item owners to review incoming student borrow requests and approve them promptly.',
        icon: 'CheckCircle2',
      },
      {
        title: 'Verified Student Authentication',
        description:
          'Implemented login and signup verification using Firebase Authentication to keep campus borrowing secure.',
        icon: 'ShieldCheck',
      },
      {
        title: 'Media & System Architecture',
        description:
          'Integrated Cloudinary for item imagery and structured application data using Data Flow Diagrams (DFD) and Entity-Relationship (ER) models.',
        icon: 'Layers',
      },
    ],
    techStack: [
      { name: 'Flutter', category: 'Cross-Platform Framework', icon: 'Smartphone' },
      { name: 'Dart', category: 'Programming Language', icon: 'Code2' },
      { name: 'Firebase Authentication', category: 'User Verification', icon: 'ShieldCheck' },
      { name: 'Cloud Firestore', category: 'Real-Time Database', icon: 'Database' },
      { name: 'Cloudinary', category: 'Media Hosting', icon: 'Cloud' },
      { name: 'Git', category: 'Version Control', icon: 'GitBranch' },
      { name: 'DFD & ER Models', category: 'System Design', icon: 'Layers' },
    ],
    challenges: [
      {
        area: 'Cross-Platform UI Consistency',
        description:
          'Designing a clean Flutter and Dart interface that makes both listing spare items and browsing campus essentials straightforward across screen sizes.',
        icon: 'Smartphone',
      },
      {
        area: 'Database & Request State Sync',
        description:
          'Structuring Cloud Firestore collections—guided by DFD and ER diagrams—to keep item availability and owner approval states synchronized in real time.',
        icon: 'Database',
      },
      {
        area: 'Authentication & Campus Trust',
        description:
          'Enforcing verified student login and signup flows through Firebase Authentication so borrowing remains limited to authenticated users.',
        icon: 'ShieldCheck',
      },
      {
        area: 'Multi-Service Integration',
        description:
          'Coordinating Cloudinary media handling alongside Cloud Firestore listings and Firebase Auth within a unified client architecture.',
        icon: 'Cloud',
      },
    ],
    outcomes: [
      {
        title: 'Core Lending Workflow Implemented',
        description:
          'Successfully built student authentication, real-time Firestore item listings, campus browsing, and instant owner request approvals.',
        icon: 'CheckCircle2',
      },
      {
        title: 'Practical Campus Problem Addressed',
        description:
          'Provided a structured digital platform for sharing temporary essentials like chargers, lab equipment, helmets, calculators, and books within a college setting.',
        icon: 'Target',
      },
      {
        title: 'System Design & Data Modeling',
        description:
          'Strengthened practical knowledge of translating Data Flow Diagrams (DFD) and Entity-Relationship (ER) models into Cloud Firestore schemas.',
        icon: 'Layers',
      },
      {
        title: 'Cloud & Cross-Platform Experience',
        description:
          'Gained hands-on development experience connecting Flutter interfaces with Firebase services and Cloudinary media workflows.',
        icon: 'TrendingUp',
      },
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'fuel-and-fix',
    title: 'Fuel & Fix Assist',
    subtitle: 'Roadside Emergency Assistance Platform',
    role: 'Mobile & Web Developer',
    timeline: 'Aug 2025 – Jan 2026',
    featured: true,
    previewVariant: 'fuelfix',
    description:
      'An on-demand emergency service application designed to connect stranded drivers experiencing fuel shortages or vehicle breakdowns with the nearest active roadside mechanics and fuel delivery units in real time.',
    technologies: [
      'Flutter',
      'Dart',
      'Cloud Firestore',
      'Firebase Authentication',
      'Firebase Storage',
    ],
    overview: {
      whatItIs:
        'Fuel & Fix Assist is an on-demand roadside emergency assistance application developed with Flutter, Dart, and Firebase for both mobile and web access.',
      whyDeveloped:
        'Built to give motorists a direct, responsive way to request urgent roadside assistance instead of searching blindly during breakdowns or fuel shortages.',
      problemSolved:
        'Bridges the gap between stranded drivers and active roadside mechanics or fuel delivery providers with live request coordination.',
      intendedUsers:
        'Stranded motorists experiencing fuel shortages or vehicle breakdowns, alongside active roadside mechanics and fuel delivery providers.',
    },
    features: [
      {
        title: 'On-Demand Emergency Requests',
        description:
          'Responsive Flutter mobile and web application enabling motorists to request nearby fuel delivery or mechanic assistance.',
        icon: 'Fuel',
      },
      {
        title: 'Active Provider Connection',
        description:
          'Configured Cloud Firestore to manage incoming service requests and connect stranded drivers with active roadside providers.',
        icon: 'Wrench',
      },
      {
        title: 'Live Request Tracking',
        description:
          'Uses Firestore live updates to display service request progress continuously from initial submission to resolution.',
        icon: 'Activity',
      },
      {
        title: 'Authentication & Cloud Storage',
        description:
          'Integrates Firebase Authentication for verified access and Firebase Storage alongside Firestore request records.',
        icon: 'ShieldCheck',
      },
    ],
    techStack: [
      { name: 'Flutter', category: 'Mobile & Web Framework', icon: 'Smartphone' },
      { name: 'Dart', category: 'Programming Language', icon: 'Code2' },
      { name: 'Cloud Firestore', category: 'Real-Time Database', icon: 'Database' },
      { name: 'Firebase Authentication', category: 'Access & Security', icon: 'ShieldCheck' },
      { name: 'Firebase Storage', category: 'Cloud File Storage', icon: 'HardDrive' },
    ],
    challenges: [
      {
        area: 'Live Request Lifecycle Management',
        description:
          'Configuring Cloud Firestore to record service request status changes reliably and keep drivers updated from submission to resolution.',
        icon: 'Database',
      },
      {
        area: 'Urgent User Experience Design',
        description:
          'Designing a responsive Flutter layout that lets stranded drivers submit fuel or mechanic requests quickly across mobile and web.',
        icon: 'Smartphone',
      },
      {
        area: 'Driver-Provider Coordination',
        description:
          'Structuring backend request data to connect incoming motorist requests cleanly with active roadside mechanics and fuel delivery units.',
        icon: 'RefreshCw',
      },
      {
        area: 'Authentication & Storage Integration',
        description:
          'Connecting Firebase Authentication, Cloud Firestore, and Firebase Storage seamlessly within a unified cross-platform workflow.',
        icon: 'ShieldCheck',
      },
    ],
    outcomes: [
      {
        title: 'End-to-End Request Flow Implemented',
        description:
          'Successfully built emergency request submission, status management in Cloud Firestore, provider matching, and live progress tracking.',
        icon: 'CheckCircle2',
      },
      {
        title: 'Practical Roadside Assistance Solution',
        description:
          'Addressed real-world roadside coordination needs by connecting stranded motorists directly with active fuel delivery and mechanic support.',
        icon: 'Target',
      },
      {
        title: 'Real-Time Firestore Proficiency',
        description:
          'Built strong practical familiarity with live Firestore listeners, status-driven workflows, and backend data organization.',
        icon: 'Database',
      },
      {
        title: 'Responsive Cross-Platform Skills',
        description:
          'Developed hands-on experience building responsive mobile and web utility applications using Flutter, Dart, and Firebase.',
        icon: 'TrendingUp',
      },
    ],
    githubUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'College of Engineering Thalassery',
    period: 'Expected 2027',
    status: 'Currently Pursuing',
    details:
      'Advancing postgraduate expertise in software engineering, application architecture, databases, and modern computing systems.',
  },
  {
    id: 'bsc',
    degree: 'Bachelor of Science in Computer Science (B.Sc.)',
    institution: 'Mahatma Gandhi College, Iritty',
    period: '2022 – 2025',
    score: '82% Aggregate',
    details:
      'Completed my undergraduate degree in Computer Science with 82% aggregate marks. Maintained steady academic progress throughout my educational journey.',
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary (Plus Two – Science Stream)',
    institution: 'GHSS Kuthuparamba',
    score: '95% Score',
    details:
      'Achieved 95% in the Higher Secondary Board examinations through dedication and consistent academic effort. Recognised my potential through continuous learning and academic growth.',
  },
  {
    id: 'sslc',
    degree: 'SSLC (Secondary School Leaving Certificate)',
    institution: 'KHSS',
    details: 'Completed secondary schooling with a strong foundation in science and mathematics.',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'ibm-web',
    title: 'Introduction to HTML, CSS, & JavaScript',
    issuer: 'IBM (Coursera)',
    issueDate: '10 Jun 2025',
    description:
      'Verified course certificate covering frontend fundamentals, modern web layouts, semantic markup, and interactive scripting.',
    tags: [],
    fileUrl: '/certificates/IBM_HTML_CSS_JavaScript_Certificate.pdf',
    fileName: 'IBM_HTML_CSS_JavaScript_Certificate.pdf',
    fileType: 'pdf',
    credentialUrl: 'https://coursera.org/verify/CSUAQ2DTKTH3',
  },
  {
    id: 'ibm-ai',
    title: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM (Coursera)',
    issueDate: '8 May 2025',
    description:
      'Verified course certificate covering core AI concepts, machine learning fundamentals, and real-world industry applications.',
    tags: [],
    fileUrl: '/certificates/IBM_Introduction_to_AI_Certificate.pdf',
    fileName: 'IBM_Introduction_to_AI_Certificate.pdf',
    fileType: 'pdf',
    credentialUrl: 'https://coursera.org/verify/PRL2IJ654O37',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'bsc-rank',
    title: 'Top 10 Rank Holder — B.Sc. Computer Science',
    metric: '82% Aggregate',
    institution: 'Mahatma Gandhi College, Iritty',
    description:
      'Ranked among the Top 10 students across the degree program with consistent academic performance.',
  },
  {
    id: 'plus-two-rank',
    title: 'Top 5 Rank Holder — Higher Secondary (Science)',
    metric: '95% Score',
    institution: 'GHSS Kuthuparamba',
    description:
      'Secured a Top 5 academic ranking in the science stream in Higher Secondary Board examinations.',
  },
];
