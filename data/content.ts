export const profile = {
  name: "Tas",
  title: "Full Stack Developer",
  tagline: "Crafting Fast, Scalable & Beautiful Digital Products",
  location: "Dhaka, Bangladesh",
  email: "m.iftakharulalam122@gmail.com",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/yourhandle",
    linkedin: "https://www.linkedin.com/in/m-iftakhar-ul-alam-b843462bb/",
    instagram: "https://www.instagram.com/amiftakhar/",
  },
};

export const about = {
  story: [
    "Started out breaking things in a browser console years before I understood what a DOM node was — the curiosity never left.",
    "Now I'm a CSE student who spends as much time shipping real interfaces as studying theory, because the two make each other sharper.",
    "My approach: understand the problem before touching a framework, keep components small and honest, and treat performance and accessibility as features — not afterthoughts.",
  ],
  philosophy:
    "Good software is invisible. If someone notices the UI, I probably over-engineered it.",
};

export const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  Backend: ["Node.js", "Express", "REST APIs", "Python"],
  Database: ["PostgreSQL", "MongoDB", "SQLite"],
  Cloud: ["Vercel", "AWS S3"],
  Tools: ["Git", "Figma", "Postman"],
  DevOps: ["Docker (basics)", "GitHub Actions"],
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  cover: string;
  problem: string;
  approach: string;
  challenges: string;
  lessons: string;
};

export const projects: Project[] = [
  {
    slug: "hospital-patient-serial-system",
    name: "Hospital Patient Serial Management System",
    description:
      "Desktop app that replaces paper token queues with a searchable digital serial system for outpatient departments.",
    tech: ["Python", "Tkinter", "SQLite"],
    features: [
      "Live queue with serial auto-increment",
      "Patient search and record lookup",
      "Daily reset and reporting",
    ],
    github: "https://github.com/yourhandle/hospital-serial-system",
    cover: "/projects/hospital-serial.png",
    problem:
      "Outpatient desks were tracking patient order on paper, causing lost tokens and disputes over turn order.",
    approach:
      "Built a Tkinter desktop app backed by SQLite so the front desk needs no internet connection and no new hardware.",
    challenges:
      "Recovering the project after a local file-loss incident meant rebuilding state management carefully with more frequent commits.",
    lessons:
      "Commit early, commit often — and keep a local backup habit separate from git.",
  },
  {
    slug: "leadfinder",
    name: "LeadFinder",
    description:
      "Independent lead-scanning web app that surfaces prospects matching a set of business filters.",
    tech: ["FastAPI", "Python", "Vanilla JS"],
    features: [
      "Configurable scan filters",
      "Lightweight JSON API",
      "No-build vanilla JS front end for fast iteration",
    ],
    cover: "/projects/leadfinder.png",
    problem:
      "Manually searching for leads across scattered sources doesn't scale past a handful of prospects a day.",
    approach:
      "FastAPI backend does the scanning/scoring; a vanilla JS front end keeps the UI dependency-free and fast to iterate on.",
    challenges: "Balancing scan breadth against response time on a single backend process.",
    lessons: "Not every project needs a framework — vanilla JS was the right call here.",
  },
  // ↓ Placeholders to hit the 3x2 grid — replace slug/name/cover/links with real projects.
  {
    slug: "placeholder-project-3",
    name: "Your Next Project",
    description: "Swap this for a real project — name, description, tech, links.",
    tech: ["Next.js", "TypeScript"],
    features: ["Replace with real features"],
    cover: "/projects/placeholder.png",
    problem: "Replace with the real problem statement.",
    approach: "Replace with the real approach.",
    challenges: "Replace with real challenges.",
    lessons: "Replace with real lessons.",
  },
  {
    slug: "placeholder-project-4",
    name: "Your Next Project",
    description: "Swap this for a real project — name, description, tech, links.",
    tech: ["React", "Node.js"],
    features: ["Replace with real features"],
    cover: "/projects/placeholder.png",
    problem: "Replace with the real problem statement.",
    approach: "Replace with the real approach.",
    challenges: "Replace with real challenges.",
    lessons: "Replace with real lessons.",
  },
  {
    slug: "placeholder-project-5",
    name: "Your Next Project",
    description: "Swap this for a real project — name, description, tech, links.",
    tech: ["PostgreSQL", "Express"],
    features: ["Replace with real features"],
    cover: "/projects/placeholder.png",
    problem: "Replace with the real problem statement.",
    approach: "Replace with the real approach.",
    challenges: "Replace with real challenges.",
    lessons: "Replace with real lessons.",
  },
  {
    slug: "placeholder-project-6",
    name: "Your Next Project",
    description: "Swap this for a real project — name, description, tech, links.",
    tech: ["Tailwind CSS", "MongoDB"],
    features: ["Replace with real features"],
    cover: "/projects/placeholder.png",
    problem: "Replace with the real problem statement.",
    approach: "Replace with the real approach.",
    challenges: "Replace with real challenges.",
    lessons: "Replace with real lessons.",
  },
];

export type PricingPlan = {
  name: string;
  price: string | null;
  perfectFor: string[];
  includes: string[];
  cta: string;
  highlight?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Landing Page",
    price: "$500",
    perfectFor: [
      "Personal Portfolio",
      "Product Page",
      "Event Page",
      "Landing Campaign",
    ],
    includes: [
      "Modern Design",
      "Mobile Responsive",
      "Contact Form",
      "Basic SEO",
      "Fast Loading",
      "Social Media Links",
    ],
    cta: "Get started",
  },
  {
    name: "Business Website",
    price: "$1000",
    perfectFor: [
      "Company Website",
      "Restaurant Website",
      "Clinic Website",
      "E-commerce Store",
    ],
    includes: [
      "Multiple Pages",
      "CMS Ready",
      "Admin Dashboard",
      "API Integration",
      "Bug Fixes",
    ],
    cta: "Get started",
    highlight: true,
  },
  {
    name: "Website Maintenance",
    price: "$2000",
    perfectFor: [
      "Existing Websites",
      "Business Owners",
      "Online Stores",
      "Company Websites",
    ],
    includes: [
      "Regular Updates",
      "Bug Fixes",
      "Security Checks",
      "Backup & Restore",
      "Performance Optimization",
      "Technical Support",
    ],
    cta: "Get started",
  },
  {
    name: "Custom Website",
    price: null,
    perfectFor: [
      "Booking Website",
      "School Website",
      "Hospital Website",
      "Any Custom Idea",
    ],
    includes: [
      "Custom Design",
      "Custom Features",
      "Database Integration",
      "User Login System",
      "API Integration",
      "Scalable Architecture",
    ],
    cta: "Contact me",
  },
];

export const experience = [
  {
    period: "Ongoing",
    title: "B.Sc. in Computer Science & Engineering",
    org: "Green University of Bangladesh",
    type: "Education",
  },
  {
    period: "Current",
    title: "Front-End Web Development Intern",
    org: "FrameLabs Foundry, Dhaka",
    type: "Internship",
  },
  {
    period: "Ongoing",
    title: "Independent Projects",
    org: "Self-directed",
    type: "Personal Projects",
  },
];

export const services = [
  { title: "Landing Pages", desc: "Fast, conversion-focused single pages." },
  { title: "Business Websites", desc: "Multi-page sites with CMS-ready content." },
  { title: "Admin Dashboards", desc: "Data-dense internal tools that stay usable." },
  { title: "Full Stack Applications", desc: "End-to-end apps, front end to database." },
  { title: "API Development", desc: "REST APIs designed for real client needs." },
  { title: "Authentication Systems", desc: "Secure login, sessions, role-based access." },
  { title: "Bug Fixing & Maintenance", desc: "Diagnose, fix, document, move on." },
  { title: "Performance Optimization", desc: "Lighthouse audits turned into real fixes." },
];

export const faqs = [
  {
    q: "What's your typical project timeline?",
    a: "Depends on scope — a landing page can ship in days; a full stack app takes weeks. I'll give a concrete estimate after a scoping call.",
  },
  {
    q: "Do you work with existing codebases?",
    a: "Yes — bug fixes, feature additions, and refactors on existing projects are welcome.",
  },
  {
    q: "How do we communicate during a project?",
    a: "Email or WhatsApp for updates, with a shared task board for anything multi-week.",
  },
];
