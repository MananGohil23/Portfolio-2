/**
 * Source of truth for every piece of content on the site.
 *
 * PLACEHOLDERS
 * ------------
 * Anything set to the `TODO` sentinel (or a string starting with "TODO") is
 * treated as "waiting for Manan's input" and rendered as a dashed slot in the
 * UI. Replace the value and the slot disappears automatically.
 *
 *   photo: TODO            -> shows a "drop your photo here" frame
 *   images: [] / TODO      -> shows a "add a project shot" frame
 *   live/repo: TODO        -> link is hidden / shown as an empty slot
 */
export const TODO = 'TODO'

const isPlaceholder = (value) => value === TODO || (typeof value === 'string' && value.startsWith(TODO))
export { isPlaceholder }

/**
 * Image descriptors point at the pre-generated AVIF/WebP variants in
 * `public/images/` (`<name>-<width>.avif|webp`). `widths` lists the variants
 * that exist on disk; see ResponsiveImage.jsx.
 */
const shot = (name, width = 1917, height = 1078) => ({
  name,
  width,
  height,
  widths: [640, 1024, 1600],
})

export const profile = {
  name: 'Manan Gohil',
  initials: 'MG',
  firstName: 'Manan',
  lastName: 'Gohil',
  location: 'Mumbai, Maharashtra',
  tagline: 'AI, data & the web — built to be used.',
  role: 'Computer Science (Data Science) student',
  photo: { name: 'MananGohil', width: 1000, height: 1250, widths: [480, 768, 1000] },
  resumeFile: '/Manan_Gohil_Resume.pdf',
  available: 'Open to internships',
  bio: [
    'Second-year Computer Science (Data Science) student with a strong interest in AI, data analytics and scalable systems.',
    'I build real-world projects spanning machine learning, web technologies and governance-focused AI, and I care about turning messy problems into things people can actually use.',
  ],
}

export const contact = {
  email: 'manangohil2357@gmail.com',
  phone: '+91 7977960537',
  phoneHref: 'tel:+917977960537',
  linkedin: 'https://linkedin.com/in/manan-gohil',
  linkedinLabel: 'linkedin.com/in/manan-gohil',
  github: 'https://github.com/MananGohil23',
  githubLabel: 'github.com/MananGohil23',
  twitter: 'https://x.com/MananGohil19',
  twitterLabel: '@MananGohil19',
  formEndpoint: 'https://formspree.io/f/mljdlvdw',
}

export const stats = [
  { label: 'CGPA', value: '9.83' },
  { label: 'Graduating', value: '2029' },
  { label: 'JEE %ile', value: '95.44' },
]

export const projects = [
  {
    id: 'edudash',
    title: 'EduDash',
    subtitle: 'Student Dashboard & AI Tutor',
    context: 'Personal Project',
    accent: 'mustard',
    year: '2026',
    images: [
      shot('edudash1', 1920, 1080),
      shot('edudash2', 1920, 1080),
      shot('edudash3', 1920, 1080),
      shot('edudash4', 1920, 1080),
      shot('edudash5', 1920, 1080),
      shot('edudash6', 1920, 1080),
      shot('edudash7', 1920, 1080),
    ],
    live: 'https://edu-dash-anb2.vercel.app/',
    repo: 'https://github.com/MananGohil23/EduDash.git',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS', 'RAG', 'Groq', 'Gemini'],
    points: [
      'Built a full-stack student dashboard covering attendance analytics, assignment tracking and curated YouTube lecture playlists.',
      'Added a RAG-powered AI Tutor grounded in shared textbooks and personal PDF/TXT/MD notes, with streamed Markdown answers and page citations.',
      'Developed a PDF attendance parser pipeline with subject-wise breakdowns, shortage prediction and session persistence.',
      'Implemented JWT auth, role-based document management, custom source categories and per-user saved chat history.',
      'Redesigned the UI with a neo-brutalist Tailwind system, animated sidebar, drag-and-drop uploads and light/dark themes.',
    ],
  },
  {
    id: 'sugarcare',
    title: 'SugarCareDiabetes',
    subtitle: 'AI Health Platform',
    context: 'TechnoVate, D.Y. Patil University',
    accent: 'coral',
    year: '2025',
    images: [
      shot('sugar1', 1897, 1078),
      shot('sugar2', 1918, 1078),
      shot('sugar3', 1892, 1078),
      shot('sugar4', 1896, 1078),
    ],
    live: 'https://sugar-care-diabetes.vercel.app/',
    repo: 'https://github.com/MananGohil23/SugarCareDiabetes.git',
    tags: ['Python', 'Machine Learning', 'Chatbot', 'HTML/CSS', 'JavaScript'],
    points: [
      'Built an AI-powered system for diabetes risk prediction using real-time user inputs.',
      'Developed a health chatbot for diet and exercise recommendations.',
      'Shipped a full-stack application with Python, HTML/CSS and JavaScript.',
      'Focused on user-centric design and real-world healthcare applicability.',
    ],
  },
  {
    id: 'djsce-express',
    title: 'DJSCE eXpress Website',
    subtitle: 'Official Events Website',
    context: 'DJSCE eXpress',
    accent: 'cobalt',
    year: '2026',
    images: [shot('express1', 1917, 911), shot('express2')],
    live: 'https://www.djscexpress.com/previous-events',
    tags: ['Frontend', 'HTML', 'CSS', 'JavaScript', 'Collaboration'],
    points: [
      "Contributed to the development of DJSCE eXpress's new official website.",
      'Built the Previous Events page with an interactive timeline of every event hosted by the committee.',
      'Collaborated with the team on broader front-end development across the site.',
    ],
  },
]

export const experience = [
  {
    role: 'Technical & Creatives Associate',
    org: 'DJSCE eXpress',
    period: 'Feb 2026 — Present',
    accent: 'coral',
    points: [
      'Contributed to technical and creative initiatives within the college community.',
      'Collaborated in team-based environments for event execution and management.',
    ],
  },
  {
    role: 'Web Development & Creatives Committee Member',
    org: 'DJS Compute',
    period: 'Aug 2026 — Present',
    accent: 'cobalt',
    points: ['Contributing to web development and creative initiatives within the DJS Compute community.'],
  },
  {
    role: 'Software Team Member',
    org: 'DJS Arya',
    period: 'Jun 2026 — Present',
    accent: 'teal',
    points: [
      'Working on radio communication between the CanSat and its ground control station.',
      'Gaining hands-on experience with sensor integration for CanSat payloads.',
      'Contributing to the in-house ground control station software.',
    ],
  },
]

export const achievements = [
  {
    id: 'pixel-paranoia',
    title: 'Pixel Paranoia',
    award: 'Runner Up',
    event: '6-Hour UI/UX Hackathon',
    organizer: 'DJCSI · DJSCE',
    period: '2026',
    accent: 'mustard',
    summary:
      'Placed Runner Up at DJCSI’s Pixel Paranoia, a six-hour UI/UX hackathon, turning a problem statement into a polished, user-centred design against the clock.',
    highlights: [
      'Took a product idea from concept to a complete UI/UX prototype in a six-hour sprint.',
      'Presented the final design to the judges and finished Runner Up at DJSCE, Mumbai.',
    ],
  },
]

export const education = [
  {
    degree: 'B.Tech. Computer Science (Data Science)',
    school: 'Dwarkadas J. Sanghvi College of Engineering',
    period: '2025 — 2029',
    detail: 'CGPA: 9.83',
  },
  {
    degree: 'HSC (PCM)',
    school: 'Brio E.Tech Jr. College',
    period: '2023 — 2025',
    detail: 'JEE Mains: 95.44 percentile · JEE Advanced: AIR 19792',
  },
]

export const skillGroups = [
  { label: 'Languages', accent: 'coral', items: ['Python', 'Java', 'C/C++', 'JavaScript'] },
  { label: 'Web Development', accent: 'cobalt', items: ['HTML', 'CSS', 'React', 'Node.js', 'Next.js'] },
  {
    label: 'Core Concepts',
    accent: 'teal',
    items: ['Data Structures', 'Pandas', 'NumPy', 'Basic Machine Learning', 'APIs'],
  },
  { label: 'Tools', accent: 'mustard', items: ['Git (Version Control)', 'VS Code'] },
  {
    label: 'Soft Skills',
    accent: 'plum',
    items: ['Communication', 'Teamwork', 'Time Management', 'Creativity'],
  },
]

export const marqueeSkills = [
  'Python',
  'JavaScript',
  'React',
  'Node.js',
  'Next.js',
  'MongoDB',
  'Pandas',
  'NumPy',
  'Machine Learning',
  'Data Analytics',
  'REST APIs',
  'Java',
  'C/C++',
  'Git',
]

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
