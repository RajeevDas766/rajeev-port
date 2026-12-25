export const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const STACK_LAYERS = [
  { id: 'all', label: 'All Layers' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Realtime' },
  { id: 'data', label: 'Data & DevOps' },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'mern', label: 'MERN Stack' },
  { id: 'nextjs', label: 'Next.js' },
  { id: 'mean', label: 'MEAN Stack' },
];

export const INQUIRY_TOPICS = [
  'Full-time role',
  'Freelance project',
  'Collaboration',
  'General',
];

export const INLINE_AI_CHIPS = [
  {
    label: 'Skills & Stack',
    prompt: 'What are Rajeev’s core MERN and TypeScript skills?',
    jump: '#skills',
    featured: true,
  },
  {
    label: 'WeLook & ChatUs',
    prompt: 'Tell me about WeLook and ChatUs projects',
    jump: '#projects',
    featured: false,
  },
  {
    label: 'AWS & Certs',
    prompt: 'What AWS and WsCube Tech certificates does Rajeev have?',
    jump: '#experience',
    featured: false,
  },
  {
    label: 'Education',
    prompt: 'What is Rajeev’s education?',
    jump: '#education',
    featured: false,
  },
  {
    label: 'Contact',
    prompt: 'How can I contact Rajeev?',
    jump: '#contact',
    featured: false,
  },
];

export const DRAWER_AI_CHIPS = [
  {
    label: 'Skills',
    prompt: 'What are Rajeev’s core MERN and TypeScript skills?',
    jump: '#skills',
    featured: true,
  },
  {
    label: 'Projects',
    prompt: 'Tell me about WeLook and ChatUs projects',
    jump: '#projects',
    featured: false,
  },
  {
    label: 'Education',
    prompt: 'What is Rajeev’s education and AWS cert?',
    jump: '#education',
    featured: false,
  },
  {
    label: 'Contact',
    prompt: 'How can I contact Rajeev?',
    jump: '#contact',
    featured: false,
  },
];

// Fallback data used only while the backend API is unreachable or starting up.
export const FALLBACK_PORTFOLIO = {
  profile: {
    initials: 'RD',
    name: 'Rajeev Das',
    role: 'Full Stack Developer',
    location: 'Indore, India',
    fullLocation: 'Indore, Madhya Pradesh, India',
    availability: 'Open to Work',
    headline: 'Building fast, full-stack web products with MERN & TypeScript.',
    bio: 'I build full-stack web applications with React.js, Next.js, Express.js, MongoDB, TypeScript, and Docker—from responsive interfaces to REST APIs and real-time features.',
    email: 'rajeevdas766@gmail.com',
    phone: '+91 8349966394',
    phoneHref: 'tel:+918349966394',
    stats: [
      { value: '6+', label: 'Shipped Projects', tone: 'primary' },
      { value: '7.98', label: 'MCA CGPA', tone: 'primary' },
      { value: 'AWS', label: 'Cloud Certified', tone: 'secondary' },
    ],
    quickLinks: [
      { label: 'GitHub', href: 'https://github.com', isPlaceholder: true },
      { label: 'LinkedIn', href: 'https://linkedin.com', isPlaceholder: true },
    ],
  },
  skillGroups: [
    {
      title: 'Frameworks & Libraries',
      icon: 'layers',
      iconTone: 'primary',
      elevated: true,
      items: [
        { label: 'React.js', tone: 'primary' },
        { label: 'Next.js', tone: 'neutral' },
        { label: 'Express.js', tone: 'neutral' },
        { label: 'Angular', tone: 'neutral' },
        { label: 'Socket.io', tone: 'neutral' },
        { label: 'Swiper.js', tone: 'neutral' },
      ],
    },
    {
      title: 'Languages & UI',
      icon: 'code',
      iconTone: 'primary',
      elevated: false,
      items: [
        { label: 'TypeScript', tone: 'primary' },
        { label: 'JavaScript', tone: 'neutral' },
        { label: 'Python', tone: 'neutral' },
        { label: 'Tailwind CSS', tone: 'neutral' },
        { label: 'JSX / TSX', tone: 'neutral' },
        { label: 'HTML / CSS', tone: 'neutral' },
      ],
    },
    {
      title: 'Databases & Platforms',
      icon: 'dns',
      iconTone: 'secondary',
      elevated: false,
      items: [
        { label: 'MongoDB', tone: 'primary' },
        { label: 'MySQL', tone: 'neutral' },
        { label: 'Docker', tone: 'secondary' },
        { label: 'Git & GitHub', tone: 'neutral' },
        { label: 'VS Code', tone: 'neutral' },
        { label: 'English / Hindi', tone: 'neutral' },
      ],
    },
  ],
  stackBreakdown: [
    {
      id: 'react-ts',
      layer: 'frontend',
      name: 'React.js & TypeScript',
      badge: 'Frontend',
      badgeTone: 'primary',
      proficiency: 95,
      barTone: 'primary',
      description:
        'Hooks, reusable component systems, TSX type safety, and client-side state & cart flows.',
      usedIn: 'Used in: WeLook, Grocery App, Food Delivery, Freelance',
    },
    {
      id: 'next-tailwind',
      layer: 'frontend',
      name: 'Next.js & Tailwind CSS',
      badge: 'Frontend',
      badgeTone: 'primary',
      proficiency: 90,
      barTone: 'primary',
      description:
        'App Router, responsive design tokens, micro-animations, and Swiper.js carousels.',
      usedIn: 'Used in: ChatUs, SkiperJS Website Clone',
    },
    {
      id: 'node-express',
      layer: 'backend',
      name: 'Node.js & Express.js',
      badge: 'Backend',
      badgeTone: 'secondary',
      proficiency: 90,
      barTone: 'primary',
      description:
        'REST APIs, JWT authentication, payment verification, and WhatsApp order webhooks.',
      usedIn: 'Used in: WeLook, Grocery App, Food Delivery, E-Commerce',
    },
    {
      id: 'socket-webrtc',
      layer: 'backend',
      name: 'Socket.io & WebRTC',
      badge: 'Realtime',
      badgeTone: 'secondary',
      proficiency: 85,
      barTone: 'secondary',
      description:
        'Low-latency signaling, anonymous matchmaking queues, and ZegoCloud HD video streams.',
      usedIn: 'Used in: ChatUs Anonymous Video Platform',
    },
    {
      id: 'mongo-mysql',
      layer: 'data',
      name: 'MongoDB & MySQL',
      badge: 'Database',
      badgeTone: 'neutral',
      proficiency: 88,
      barTone: 'primary',
      description:
        'Document and relational modeling, inventory/order schemas, and indexed queries.',
      usedIn: 'Used in: WeLook, Grocery App, Food Delivery, E-Commerce',
    },
    {
      id: 'docker-aws',
      layer: 'data',
      name: 'Docker, Git & AWS Cloud',
      badge: 'DevOps',
      badgeTone: 'neutral',
      proficiency: 82,
      barTone: 'secondary',
      description:
        'Containerized app workflows, Git/GitHub version control, and AWS Cloud fundamentals.',
      usedIn: 'Used across full-stack deployments',
    },
  ],
  projects: [
    {
      id: 'welook',
      stack: 'mern',
      eyebrow: 'MERN STACK · 2026',
      title: 'WeLook — Luxury Watch E-Commerce',
      badge: 'Featured',
      badgeTone: 'primary',
      description:
        'Full-stack luxury watch storefront with JWT authentication, collections, cart, orders, payment verification, and WhatsApp order confirmation.',
      architecture:
        'React frontend + Express REST APIs + MongoDB collections + JWT auth & WhatsApp order confirmation flow.',
      stackSummary: 'React · Express · MongoDB',
      featured: true,
      strongBorder: false,
    },
    {
      id: 'chatus',
      stack: 'nextjs',
      eyebrow: 'NEXT.JS · WEBRTC · 2025',
      title: 'ChatUs — Anonymous Video Chat',
      badge: 'Real-time',
      badgeTone: 'neutral',
      description:
        'Real-time anonymous video chat platform using Socket.io matchmaking and ZegoCloud WebRTC for responsive HD video streaming.',
      architecture:
        'Next.js client + Socket.io signaling & queue matchmaking + ZegoCloud WebRTC peer streams.',
      stackSummary: 'Next.js · Socket.io · WebRTC',
      featured: false,
      strongBorder: true,
    },
    {
      id: 'grocery',
      stack: 'mern',
      eyebrow: 'MERN STACK · AUG 2025',
      title: 'Grocery App — Online Storefront',
      description:
        'Online grocery platform with user authentication, inventory management, shopping cart, and order processing.',
      architecture:
        'React state-driven cart + Express.js backend + MongoDB product & order schemas.',
      stackSummary: 'React · Express · MongoDB',
      featured: false,
      strongBorder: false,
    },
    {
      id: 'skiperjs',
      stack: 'nextjs',
      eyebrow: 'NEXT.JS · AUG 2025',
      title: 'SkiperJS Website Clone',
      description:
        'Animated responsive website clone built with Next.js, focused on smooth UI transitions and modular layout structure.',
      architecture:
        'Next.js App Router + Tailwind CSS + orchestrated micro-interactions.',
      stackSummary: 'Next.js · Tailwind CSS',
      featured: false,
      strongBorder: false,
    },
    {
      id: 'food-delivery',
      stack: 'mern',
      eyebrow: 'MERN STACK · JAN 2024',
      title: 'Food Delivery App',
      description:
        'Restaurant listing and online ordering app with responsive menu browsing and checkout flow.',
      architecture:
        'React.js restaurant catalog + Express APIs + MongoDB menu & order persistence.',
      stackSummary: 'React · Express · MongoDB',
      featured: false,
      strongBorder: false,
    },
    {
      id: 'mean-ecommerce',
      stack: 'mean',
      eyebrow: 'MEAN STACK · AUG 2023',
      title: 'E-Commerce Website',
      description:
        'Full-stack e-commerce platform built with Angular, Express.js, Node.js, and MongoDB covering authentication, products, and cart.',
      architecture: 'Angular SPA + Express REST backend + MongoDB database.',
      stackSummary: 'Angular · Express · MongoDB',
      featured: false,
      strongBorder: false,
    },
  ],
  experienceAndCerts: [
    {
      id: 'freelance',
      title: 'Freelance Web Developer',
      date: 'June 2025',
      dateTone: 'primary',
      elevated: true,
      icon: null,
      iconTone: 'primary',
      description:
        'Built responsive web applications with React.js and modern JavaScript frameworks for client projects.',
    },
    {
      id: 'aws-cloud',
      title: 'AWS Cloud Practitioner Essentials',
      date: 'Sep 28, 2026',
      dateTone: 'neutral',
      elevated: false,
      icon: 'verified',
      iconTone: 'secondary',
      description:
        'AWS Training & Certification covering cloud architecture, security, and core AWS services.',
    },
    {
      id: 'soc-analyst',
      title: 'Certificate of SOC Analyst Training',
      date: 'Sep 28, 2026',
      dateTone: 'neutral',
      elevated: false,
      icon: 'workspace_premium',
      iconTone: 'primary',
      description:
        'WsCube Tech Masterclass — How to Jump-Start Your SOC Analyst Training · Reg No: WS/2026/M/65381',
    },
    {
      id: 'digital-marketing',
      title: 'Certificate of Digital Marketing Masterclass',
      date: 'Sep 28, 2026',
      dateTone: 'neutral',
      elevated: false,
      icon: 'workspace_premium',
      iconTone: 'primary',
      description:
        'WsCube Tech Masterclass — Digital Marketing Career Session · Reg No: WS/2026/M/65378',
    },
  ],
  educationDegrees: [
    {
      id: 'mca',
      title: 'Master of Computer Applications (MCA)',
      subtitle: 'Sage University, Indore · 2024–2026',
      badge: '7.98 CGPA',
      borderedBadge: true,
    },
    {
      id: 'bca',
      title: 'Bachelor of Computer Applications (BCA)',
      subtitle: 'MATS University, Raipur · 2021–2024',
      badge: '8.78 CGPA',
      borderedBadge: false,
    },
  ],
  educationSchools: [
    {
      id: 'hsc',
      title: 'Higher Secondary (12th)',
      meta: '85.2% · 2021',
      tone: 'primary',
    },
  ],
};
