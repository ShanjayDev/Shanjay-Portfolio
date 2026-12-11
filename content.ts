// All the text on the site lives here. Empty values are hidden or disabled on the page.

export const profile = {
  name: 'SHANJAY DEV B',
  role: 'WEB DEVELOPER',
  headline: ['THINK DIFFERENT.', 'BUILD BEYOND.'],
  description:
    "I'm a Web Developer passionate about building modern web applications and practical digital solutions using frontend and full-stack technologies.",
  about:
    "I'm a B.Tech Artificial Intelligence and Data Science student focused on web development with React, HTML, CSS and JavaScript. I have built a real-time mining safety dashboard using React and TypeScript, along with a MERN-stack approval system featuring role-based access control. I enjoy developing user-friendly applications and solving practical problems through technology.",
}

export const links = {
  github: 'https://github.com/ShanjayDev',
  linkedin: 'https://www.linkedin.com/in/shanjay-dev-879961302/',
  email: 'shanjaydev2005@gmail.com',
  resume: 'Shanjay_Dev_Resume.pdf', // file in /public
}

export const skills = [
  { title: 'Programming Languages', items: ['JavaScript', 'TypeScript', 'Java', 'C', 'SQL'] },
  { title: 'Frontend Development', items: ['React', 'HTML', 'CSS', 'Responsive Web Design', 'UI/UX Design'] },
  // Express.js and MongoDB come from the "MERN-stack" project. Check against the resume.
  { title: 'Backend and Database', items: ['Node.js', 'Express.js', 'MongoDB'] },
]

export type Project = {
  title: string
  summary: string
  points: string[]
  stack: string[]
  code?: string
  demo?: string
}

export const projects: Project[] = [
  {
    title: 'Rural Healthcare Appointment and Patient Management System',
    summary: 'A web application for managing appointments and patients in rural healthcare.',
    points: ['Appointment management', 'Patient management'],
    stack: [], // add the technologies used
    code: '',
    demo: 'https://rhs-rural-healthcare-system.vercel.app/login',
  },
  {
    title: 'Mining Safety Dashboard',
    summary: 'A real-time dashboard for monitoring safety in mining operations.',
    points: ['Real-time monitoring interface', 'Typed React components with TypeScript'],
    stack: ['React', 'TypeScript'],
    code: '',
    demo: 'https://dev-and-co-b5we.vercel.app/Dashboard',
  },
  {
    title: 'Smart Approval System',
    summary: 'A full-stack approval system where access depends on the role of the user.',
    points: ['Role-based access control', 'Built end to end on the MERN stack'],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    code: '',
    demo: 'https://smart-approval-intelligence.vercel.app/login',
  },
]

export const education = [
  {
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: 'Bannari Amman Institute of Technology, Sathyamangalam',
    period: '2023 – 2027',
    score: 'CGPA: 6.79',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Malco Vidyalaya Matric Higher Secondary School, Mettur',
    period: '2021 – 2023',
    score: 'Percentage: 80.16%',
  },
]

// The section and its menu link appear once this list has an entry.
export const certifications: { title: string; issuer: string; year?: string; url?: string }[] = []
