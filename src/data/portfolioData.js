export const portfolioData = {
  name: 'Poonam A. Jaiswal',
  brandName: 'POONAM JAISWAL',
  hero: {
    eyebrow: "HELLO, I'M POONAM JAISWAL",
    roles: [
      'Web Developer',
      'Frontend Developer',
      'Software Development Enthusiast',
      'Creative Problem Solver',
    ],
    description:
      "I'm a passionate BCA student and aspiring Web & Software Developer who enjoys building responsive websites, exploring new technologies, and turning ideas into meaningful digital experiences.",
  },
  about: {
    headingLead: 'Get To Know ',
    headingAccent: 'Me',
    paragraphs: [
      "Hello! I'm Poonam A. Jaiswal, a BCA student currently pursuing my final semester at Sutex Bank College of Computer Application and Science, Surat.",
      'I have a strong interest in web development and software development. I enjoy working with frontend technologies, learning backend development, and creating responsive and user-friendly applications.',
      "I'm always excited to explore new technologies, improve my programming skills, and work on projects that help me grow as a developer.",
    ],
    highlights: [
      {
        label: 'Education',
        value: 'Bachelor of Computer Applications',
      },
      {
        label: 'Location',
        value: 'Surat, Gujarat, India',
      },
      {
        label: 'Career Interest',
        value: 'Web & Software Development',
      },
    ],
  },
  skills: [
    {
      category: 'Frontend Development',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Bootstrap',
        'React',
        'Responsive Web Design',
      ],
    },
    {
      category: 'Backend Development',
      items: ['Node.js', '.NET', 'PHP (Basic)'],
    },
    {
      category: 'Database',
      items: [
        'MySQL',
        'MongoDB',
        'SQL Queries',
        'Database Design',
        'Normalization',
        'ER Diagrams',
      ],
    },
    {
      category: 'Programming Languages',
      items: ['C', 'C++', 'Java (Basic)', 'Python (Basic)'],
    },
    {
      category: 'Operating Systems',
      items: ['Windows', 'Linux (Basic Commands)'],
    },
  ],
  projects: [
    {
      id: 'library-management-system',
      number: '01',
      title: 'Library Management System',
      description:
        'Developed a digital library management system to manage books, members, and daily library operations efficiently.',
      features: [
        'Book issue and return tracking.',
        'Book search functionality.',
        'Member records management.',
        'Structured database management.',
      ],
      technologies: [],
      techNote: 'Technology stack pending confirmation in resume.',
      liveUrl: '',
      githubUrl: '',
    },
    {
      id: 'personal-portfolio-website',
      number: '02',
      title: 'Personal Portfolio Website',
      description:
        'Designed and developed a responsive personal portfolio website to showcase personal information, technical skills, and projects.',
      features: [
        'Fully responsive design.',
        'Smooth animations.',
        'Interactive UI elements.',
        'About, Skills, Projects, and Contact sections.',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      techNote: '',
      liveUrl: '',
      githubUrl: '',
    },
  ],
  education: [
    {
      number: '01',
      qualification: 'Bachelor of Computer Applications (BCA)',
      institute: 'Sutex Bank College of Computer Application and Science, Surat.',
      meta: 'Status: Semester 6 – Pursuing.',
    },
    {
      number: '02',
      qualification: 'Higher Secondary Certificate (12th)',
      institute: 'Saraswati Vidhyabhavan.',
      meta: 'Result: 70%.',
    },
    {
      number: '03',
      qualification: 'Secondary School Certificate (10th)',
      institute: 'Gurukul Kanya Vidhyalay.',
      meta: 'Result: 75%.',
    },
  ],
  softSkills: [
    'Problem Solving',
    'Logical Thinking',
    'Communication',
    'Teamwork',
    'Quick Learner',
    'Adaptability',
    'Punctuality',
  ],
  contact: {
    heading: "Let's Create Something Great Together.",
    subtitle:
      "I'm always open to learning opportunities, internships, and exciting collaborations.",
    email: 'poonamjaiswal56102@gmail.com',
    phone: '+91 9510088252',
    location: 'Surat, Gujarat, India.',
    // Add real profile URLs here when available; empty links are intentionally not rendered.
    socials: {
      github: 'https://github.com/poonamjaiswal56102-del',
      linkedin: '',
      whatsapp: 'https://wa.me/919510088252',
    },
    // Replace with your Formspree / Web3Forms endpoint to enable direct form delivery.
    formEndpoint: '',
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
};
