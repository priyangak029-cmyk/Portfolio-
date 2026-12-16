export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Languages' | 'Web Technologies';
  levelLabel: string;
  progress: number; // Editable percentage placeholder (0-100)
  focus: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  placeholderGuide: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  repoUrl: string;
  isPlaceholder: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
}

export const portfolioData = {
  profile: {
    name: 'Priyanga K.',
    role: 'Computer Science Engineering Student',
    welcomeMessage:
      'Welcome to my portfolio. I am an undergraduate Computer Science Engineering student building strong foundations in programming, responsive web development, and practical software problem-solving—preparing to contribute to thoughtful engineering teams through internships.',
    profileImage: '/src/assets/images/hero_profile_placeholder_1797424805366.jpg',
    profileImageAlt:
      'Minimalist navy and light blue studio illustration representing Priyanga K., Computer Science Engineering student',
    profileCaption: 'Profile image placeholder — replace with your headshot in src/data/portfolioData.ts',
    locationPlaceholder: '[City, State — Editable Location]',
    availability: 'Open to Internships',
  },

  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as NavLinkItem[],

  about: {
    heading: 'Building a disciplined foundation in software and the web.',
    paragraphs: [
      'I am Priyanga K., a Computer Science and Engineering undergraduate at Sathyabama Institute of Science and Technology (2026–2029). My academic focus centers on understanding how reliable software is structured—from low-level programming fundamentals to clean, accessible web interfaces.',
      'I enjoy translating classroom concepts into hands-on code using Java, Python, C Programming, HTML, CSS, and JavaScript. I am especially interested in modern web development, software engineering practices, and technologies that make everyday tools clearer and faster to use.',
    ],
    editableNote:
      '[Editable Personal Note Placeholder: Add a brief sentence about your specific technical curiosity, favorite engineering subjects, or internship goals.]',
    highlights: [
      { label: 'Degree Program', value: 'B.E. CSE' },
      { label: 'University', value: 'Sathyabama Institute' },
      { label: 'Study Period', value: '2026–2029' },
      { label: 'Core Focus', value: 'Programming & Web' },
    ],
  },

  skills: [
    {
      id: 'java',
      name: 'Java',
      category: 'Languages',
      levelLabel: 'Object-Oriented Programming',
      progress: 75,
      focus: 'Classes, inheritance, data structures practice, and structured problem solving.',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'Languages',
      levelLabel: 'Scripting & Logic',
      progress: 78,
      focus: 'Clean syntax, algorithmic thinking, file handling, and foundational automation.',
    },
    {
      id: 'c-programming',
      name: 'C Programming',
      category: 'Languages',
      levelLabel: 'Core Systems Foundation',
      progress: 72,
      focus: 'Pointers, arrays, functions, memory concepts, and procedural programming.',
    },
    {
      id: 'html',
      name: 'HTML',
      category: 'Web Technologies',
      levelLabel: 'Semantic Markup',
      progress: 88,
      focus: 'Accessible semantic HTML5 structure, forms, landmarks, and clean document flow.',
    },
    {
      id: 'css',
      name: 'CSS',
      category: 'Web Technologies',
      levelLabel: 'Responsive Layout',
      progress: 82,
      focus: 'CSS3 Flexbox, Grid, responsive breakpoints, typography, and subtle transitions.',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Web Technologies',
      levelLabel: 'Interactive Frontend',
      progress: 74,
      focus: 'DOM manipulation, event handling, form validation, and modular browser logic.',
    },
  ] as SkillItem[],

  projects: [
    {
      id: 'project-01',
      index: '01',
      title: 'Web Application Project (Placeholder)',
      category: 'Frontend Development',
      summary:
        '[Editable Project Placeholder: Describe a responsive website or interactive web tool you built—include the user problem, layout approach, and key browser features.]',
      placeholderGuide:
        'Replace this placeholder in src/data/portfolioData.ts with your project title, live demo link, GitHub repository URL, and a concise summary of what you built.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: '/src/assets/images/project_placeholder_web_1797424808525.jpg',
      imageAlt: 'Minimalist navy and ice blue responsive web interface mockup placeholder',
      liveUrl: '#',
      repoUrl: '#',
      isPlaceholder: true,
    },
    {
      id: 'project-02',
      index: '02',
      title: 'Programming & Logic Project (Placeholder)',
      category: 'Software Engineering',
      summary:
        '[Editable Project Placeholder: Summarize a Java or Python application—such as a console utility, data manager, or academic mini-project you designed.]',
      placeholderGuide:
        'Update this entry in src/data/portfolioData.ts once your coursework or personal repository is ready to share with internship reviewers.',
      technologies: ['Java', 'Python'],
      image: '/src/assets/images/project_placeholder_algorithms_1797424807824.jpg',
      imageAlt: 'Minimalist geometric metallic navy and glass blocks representing software architecture',
      liveUrl: '#',
      repoUrl: '#',
      isPlaceholder: true,
    },
    {
      id: 'project-03',
      index: '03',
      title: 'C & Core Computing Project (Placeholder)',
      category: 'Academic Lab / Utility',
      summary:
        '[Editable Project Placeholder: Outline a structured C programming project or foundational web interface built during your Computer Science coursework.]',
      placeholderGuide:
        'Add screenshots, problem statement details, and your GitHub repository URL in src/data/portfolioData.ts when publishing your completed work.',
      technologies: ['C Programming', 'HTML', 'CSS'],
      image: '/src/assets/images/project_placeholder_software_1797424808329.jpg',
      imageAlt: 'Minimalist modern student developer desk with laptop and navy notebook',
      liveUrl: '#',
      repoUrl: '#',
      isPlaceholder: true,
    },
  ] as ProjectItem[],

  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    duration: '2026–2029',
    locationPlaceholder: 'Chennai, Tamil Nadu',
    courseworkPlaceholder:
      '[Editable Academic Placeholder: Add relevant coursework (e.g., Data Structures, Object-Oriented Programming, Web Technologies) or current GPA when ready.]',
  },

  contact: {
    emailPlaceholder: 'priyanga.k@example.com',
    emailNote: 'Editable email placeholder — update to your preferred contact address in portfolioData.ts',
    socialLinks: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/your-profile',
        url: 'https://www.linkedin.com',
        isPlaceholder: true,
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/your-username',
        url: 'https://github.com',
        isPlaceholder: true,
      },
      {
        id: 'resume',
        label: 'Resume / CV',
        handle: '[Add Resume PDF Link]',
        url: '#contact',
        isPlaceholder: true,
      },
    ] as SocialLinkItem[],
  },
};
