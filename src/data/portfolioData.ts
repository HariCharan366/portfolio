export interface SkillCategory {
  category: string;
  icon?: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  timeline?: string;
  description: string;
  features: string[];
  techStack: {
    ai?: string[];
    frontend?: string[];
    backend?: string[];
    database?: string[];
    tools?: string[];
    architecture?: string[];
    general?: string[];
  };
  image: string;
  images?: {
    src: string;
    alt: string;
    label?: string;
  }[];
  repoUrl?: string;
  liveDemoUrl?: string;
  status: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  timeline: string;
  gpa: string;
  status: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  imageFit?: "cover" | "contain";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialUrl?: string;
  icon?: string;
  badge?: string;
  description?: string;
}

export interface PortfolioConfig {
  personal: {
    fullName: string;
    compactName: string;
    title: string;
    roleLine: string;
    tagline: string;
    college: string;
    degree: string;
    branch: string;
    graduationYear: number;
    email: string;
    phone: string;
    location: string;
    intro: string;
    aboutBio: string[];
    github: string;
    linkedin: string;
    telegram: string;
    telegramUsername: string;
    resumeUrl: string;
    heroImage: string;
    aboutImage: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  skills: {
    displayMode: 'active' | 'placeholder' | 'hidden';
    notice: string;
    categories: SkillCategory[];
  };
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: {
    displayMode: 'active' | 'placeholder' | 'hidden';
    items: CertificationItem[];
  };
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    telegram: string;
    location: string;
    formspreeEndpoint?: string;
    emailjsServiceId?: string;
    emailjsTemplateId?: string;
    emailjsPublicKey?: string;
  };
}

// Single source of truth for role/tagline used across title, Hero, and About
const ROLE_LINE = "AI & Full Stack Developer";
const TAGLINE = "B.Tech CSE Student";

export const portfolioData: PortfolioConfig = {
  personal: {
    fullName: "Hari Charan Sai Vignesh Dudiki",
    compactName: "Hari Charan",
    title: `${ROLE_LINE} | ${TAGLINE}`,
    roleLine: ROLE_LINE,
    tagline: TAGLINE,
    college: "K L E F Deemed To Be University",
    degree: "Bachelor of Technology",
    branch: "Computer Science and Engineering (CSE)",
    graduationYear: 2029,
    email: "haricharandudiki@gmail.com",
    phone: "+91 9392212378",
    location: "Vijayawada, India",
    intro:
      "B.Tech CSE student at KL University with foundational knowledge in Python, Java, JavaScript, and full-stack development, passionate about building practical digital solutions and AI-powered web applications.",
    aboutBio: [
      "B.Tech CSE student with foundational knowledge of Python, Java, JavaScript, TypeScript, HTML5, CSS3, Data Structures and Algorithms, Object-Oriented Programming, and full-stack software development.",
      "Experienced in applying programming and problem-solving skills through academic and personal projects. Strong interest in full-stack web applications, AI API integration, debugging, and building practical software solutions.",
      "Adaptable and eager to learn new technologies while contributing to collaborative software development teams."
    ],
    github: "https://github.com/HariCharan366",
    linkedin: "https://www.linkedin.com/in/dudiki-hari-charan/",
    telegram: "https://t.me/haricharan0007",
    telegramUsername: "haricharan0007",
    resumeUrl: "/Resume.pdf",
    heroImage: "/assets/images/My_Pic.webp",
    aboutImage: "/assets/images/Pic.webp"
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ],

  skills: {
    displayMode: "active",
    notice: "",
    categories: [
      {
        category: "Programming Languages",
        icon: "code",
        skills: ["Python", "Java", "JavaScript", "TypeScript", "C/C++"]
      },
      {
        category: "Web & Full Stack",
        icon: "globe",
        skills: [
          "React",
          "Next.js",
          "Node.js",
          "Express",
          "HTML5",
          "CSS3",
          "Responsive Web Design"
        ]
      },
      {
        category: "AI & LLM Integration",
        icon: "brain",
        skills: [
          "Google Gemini API",
          "Groq & OpenRouter APIs",
          "Multi-Provider LLM Failover",
          "Prompt Engineering",
          "Structured Output Validation (Zod)"
        ]
      },
      {
        category: "Databases & Tools",
        icon: "database",
        skills: [
          "MongoDB",
          "PostgreSQL",
          "SQL / MySQL",
          "Prisma",
          "Git",
          "GitHub",
          "REST APIs",
          "VS Code",
          "Linux"
        ]
      },
      {
        category: "Core Computer Science",
        icon: "wrench",
        skills: [
          "Data Structures & Algorithms",
          "Object-Oriented Programming (OOP)",
          "Complexity Analysis",
          "Testing",
          "Debugging",
          "Version Control"
        ]
      },
      {
        category: "Soft Skills",
        icon: "users",
        skills: [
          "Leadership",
          "Team Management",
          "Collaboration",
          "Problem Solving",
          "Adaptability"
        ]
      }
    ]
  },

  projects: [
    {
      id: "ai-travel-planner",
      title: "TravelMate AI – AI Trip Planner & Route Maps",
      subtitle: "Multi-Provider AI Itinerary Generator & Travel Workspace",
      description:
        "An AI-powered travel planner that generates day-by-day itineraries validated against the user's trip budget. It orchestrates a 4-stage AI pipeline across Gemini, Groq, OpenRouter, and Cloudflare Workers AI with a deterministic rule-based fallback, Zod checks, and PostgreSQL caching. Trips include live weather forecasts, multi-currency budget tracking, interactive route maps, and PDF or calendar export.",
      features: [
        "4-stage AI pipeline (Researcher, Builder, Budget Optimizer, Critic) with multi-provider failover and built-in fallback",
        "SSE-streaming grounded Trip Advisor that proposes preview diffs before updating the itinerary in PostgreSQL",
        "7-category budget planner with Recharts charts, style estimates, and live Frankfurter ECB currency conversion",
        "Live Open-Meteo weather forecasts (with historical archive fallback) and daily pacing recommendations",
        "Interactive Leaflet OpenStreetMap route map with numbered stops, intercity transit estimates, and Google Maps links",
        "Revocable public share links, client-side PDF and .ics calendar exports, and Argon2id cookie authentication"
      ],
      techStack: {
        ai: [
          "Google Gemini",
          "Groq",
          "OpenRouter",
          "Cloudflare Workers AI",
          "4-Stage Critic Pipeline"
        ],
        frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Leaflet", "Recharts"],
        backend: ["Next.js Route Handlers", "Zod v4", "SSE Streaming", "Argon2id Auth"],
        database: ["PostgreSQL", "Prisma 7"],
        tools: ["Open-Meteo API", "Frankfurter FX API", "OpenStreetMap / Nominatim", "Vercel", "Docker"]
      },
      image: "/assets/images/travel-planner.jpg",
      repoUrl: "https://github.com/HariCharan366/AI-TravelPlanner-",
      liveDemoUrl: "https://travelplanner-ai-seven.vercel.app/",
      status: "Featured AI Project"
    },
    {
      id: "quiz-builder",
      title: "QuizBuilder – Secure Online Examination System",
      subtitle: "Full-Stack Examination Platform & Admin Dashboard",
      description:
        "A full-stack online examination platform with secure full-screen exams and an admin dashboard. Students take randomized 40-question tests with anti-cheat monitoring; answer keys stay on the server and scores are evaluated by the backend. Admins manage candidates, import questions from CSV and monitor results.",
      features: [
        "Full-screen lockdown that logs tab-switch/window-blur violations and auto-submits on the 3rd",
        "Server-side random selection of 40 questions; answer keys never reach the browser",
        "Answers auto-saved to MongoDB Atlas during the exam",
        "Backend score evaluation with attempt history and result breakdown",
        "Admin dashboard with live metrics, candidate management and CSV question import",
        "JWT authentication with role-based access (student/admin)"
      ],
      techStack: {
        frontend: ["JavaScript (ES6+)", "HTML5", "CSS3 / Responsive UI"],
        backend: ["Node.js", "Express.js", "JWT Authentication", "REST APIs"],
        database: ["MongoDB Atlas", "Mongoose ODM", "Aggregation Pipelines"],
        tools: ["Git", "GitHub", "VS Code", "Vercel", "Render"],
        architecture: ["Decoupled Full-Stack", "Anti-Cheat Lockdown", "Role-Based Access Control"]
      },
      image: "/assets/images/quiz-builder.jpg",
      repoUrl: "https://github.com/HariCharan366/QuizBuilderDB",
      liveDemoUrl: "https://quizbuilder-sigma.vercel.app/",
      status: "Featured Full-Stack Project"
    }
  ],

  education: [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "K L E F Deemed To Be University",
      location: "Vijayawada, India",
      timeline: "2025 – 2029 | Pursuing",
      gpa: "9.1 / 10",
      status: "Pursuing",
      image: "/assets/images/university.jpg",
      imageWidth: 493,
      imageHeight: 369,
      imageFit: "cover"
    },
    {
      degree: "Class XII",
      institution: "Sri Chaitanya Junior College",
      location: "Guntur, India",
      timeline: "2023 – 2025 | Completed",
      gpa: "8.8 / 10",
      status: "Completed",
      image: "/assets/images/college-logo.webp",
      imageWidth: 400,
      imageHeight: 400
    },
    {
      degree: "Class X",
      institution: "Sri Chaitanya School",
      location: "Sattenapalli, India",
      timeline: "2022 – 2023 | Completed",
      gpa: "8.4 / 10",
      status: "Completed",
      image: "/assets/images/school-logo.webp",
      imageWidth: 400,
      imageHeight: 400
    }
  ],

  certifications: {
    displayMode: "hidden",
    items: [
      {
        title: "MongoDB Node.js Developer",
        issuer: "MongoDB",
        icon: "fas fa-database",
        badge: "MongoDB Developer",
        credentialUrl: "",
        description:
          "Covers MongoDB CRUD operations, document schema design, indexing, aggregation, and integrating Node.js applications with MongoDB."
      },
      {
        title: "Linguaskill Business English",
        issuer: "Cambridge Assessment English",
        icon: "fas fa-language",
        badge: "Business English",
        credentialUrl: "",
        description:
          "Cambridge English assessment evaluating reading, listening, writing, and speaking skills in business and workplace contexts."
      }
    ]
  },

  contact: {
    email: "haricharandudiki@gmail.com",
    phone: "+91 9392212378",
    github: "https://github.com/HariCharan366",
    linkedin: "https://www.linkedin.com/in/dudiki-hari-charan/",
    telegram: "https://t.me/haricharan0007",
    location: "Vijayawada, India",
    // Configure keys in .env (VITE_EMAILJS_*) for direct email delivery
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || "",
    emailjsServiceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
    emailjsTemplateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
    emailjsPublicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ""
  }
};
