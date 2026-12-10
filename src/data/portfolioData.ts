export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  implementationDetails: string;
  technologies: string[];
  githubUrl: string;
  image: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
  description: string;
}

export const PROFILE = {
  name: 'Abdul Wahhab',
  role: 'B.Tech AI & ML Student | Aspiring Software Developer',
  university: 'REVA University, Bengaluru',
  heroIntro:
    'Interested in programming, artificial intelligence, and web development—focused on turning core computer science concepts into clean, practical software projects.',
  githubUrl: 'https://github.com/abdul770099',
  linkedinUrl: 'https://www.linkedin.com/in/abdul-wahhab-a870a4387/',
  email: 'abdul77009999@gmail.com',
  phone: '9880299600',
  // Place your PDF file at: public/resume/Abdul_Wahhab_Resume.pdf
  resumePath: '/resume/Abdul_Wahhab_Resume.pdf',
  resumeLocationNote: 'public/resume/Abdul_Wahhab_Resume.pdf',
  // Update your expected graduation year below (can also be edited directly on the page)
  defaultGraduationYear: '2028',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am an undergraduate B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru. My academic journey centers on building a strong foundation in programming, algorithmic thinking, and modern software development.',
    'Alongside my coursework in data analysis and AI/ML fundamentals, I actively build web applications and systems-level exercises using C, Python, SQL, and JavaScript. I enjoy learning how clean interfaces, structured databases, and intelligent workflows come together to solve everyday problems.',
  ],
  focusAreas: [
    {
      title: 'Programming & Logic',
      detail: 'Practicing structured problem-solving in C and Python, from console graphics to data manipulation.',
    },
    {
      title: 'Web Development',
      detail: 'Building responsive, accessible interfaces with HTML, CSS, JavaScript, and React.',
    },
    {
      title: 'Data & AI Foundations',
      detail: 'Exploring relational databases with SQL/MySQL alongside core data analysis and AI/ML concepts.',
    },
  ],
};

export const EDUCATION_DATA = {
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  institution: 'REVA University, Bengaluru',
  courseworkFocus: [
    'Programming Fundamentals (C & Python)',
    'Database Management (SQL & MySQL)',
    'Web Technologies (HTML, CSS, JavaScript)',
    'Foundational Data Analysis & AI/ML Concepts',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for problem-solving, procedural logic, and scripting.',
    items: ['C', 'Python'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Building clean, responsive user interfaces and interactive client logic.',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Structuring tables, querying records, and managing relational data.',
    items: ['SQL', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Everyday workflow for version control, branching, and code editing.',
    items: ['Git', 'GitHub', 'Visual Studio Code'],
  },
  {
    id: 'other',
    title: 'Other',
    description: 'Foundational academic exploration in intelligent systems and data.',
    items: ['Basic data analysis', 'AI/ML concepts'],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor',
    category: 'C Programming',
    summary:
      'A menu-driven C project supporting drawing of rectangles, lines, triangles, and circles on a character-based canvas.',
    implementationDetails:
      'Implemented as a standalone C console application (graphics_editor.c). Through a menu-driven terminal workflow, users can draw geometric shapes—rectangles, lines, triangles, and circles—onto a character-based 2D grid canvas using coordinate geometry and modular C functions.',
    technologies: ['C', 'Terminal Canvas', 'Git'],
    githubUrl: 'https://github.com/abdul770099/2D-Graphics-Editor',
    image: '/src/assets/images/project_graphics_editor_1796218236348.jpg',
    highlights: [
      'Menu-driven console interface for selecting shape primitives',
      'Supports rectangles, lines, triangles, and circles on an ASCII character canvas',
      'Reinforces loops, coordinate math, and structured procedural design in C',
    ],
  },
  {
    id: 'ai-meeting-minutes-generator',
    title: 'AI Meeting Minutes Generator',
    category: 'Web Application',
    summary:
      'A meeting management web application (MeetFlow) with audio upload, meeting summaries, decisions, action items, and PDF export.',
    implementationDetails:
      'Currently implemented as a React, TypeScript, and Tailwind CSS frontend application featuring MP3/WAV audio upload validation, an interactive meeting minutes viewer and editor, searchable meeting history, and working client-side PDF export built with jsPDF. Summary, decision, and action-item extraction currently uses a simulated client-side workflow designed to connect to a live AI backend later.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'jsPDF'],
    githubUrl: 'https://github.com/abdul770099/MeetFlow',
    image: '/src/assets/images/project_meetflow_ui_1796218236391.jpg',
    highlights: [
      'Audio upload interface supporting MP3 and WAV file validation with progress steps',
      'Structured view for executive summaries, key decisions, and editable action items',
      'Client-side PDF export powered by jsPDF alongside simulated client-side synthesis',
    ],
  },
  {
    id: 'heartify',
    title: 'Heartify',
    category: 'Wellness Concept',
    summary:
      'A student mental wellness application concept featuring mood tracking, guided meditation, and positive affirmations.',
    implementationDetails:
      'Built as a clean HTML and CSS web concept focused on calm visual hierarchy and student well-being. Organizes daily mood check-in ideas, guided meditation exercises, and uplifting affirmations into a gentle, accessible layout.',
    technologies: ['HTML', 'CSS', 'Responsive Design'],
    githubUrl: 'https://github.com/abdul770099/heartify_website',
    image: '/src/assets/images/project_heartify_wellness_1796218236233.jpg',
    highlights: [
      'Student-focused mental wellness concept with mood tracking workflows',
      'Guided meditation and mindfulness layout structure',
      'Positive affirmations section crafted with semantic HTML and CSS',
    ],
  },
];
