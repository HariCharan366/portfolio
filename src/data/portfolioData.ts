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
    frontend?: string[];
    backend?: string[];
    database?: string[];
    tools?: string[];
    architecture?: string[];
    general?: string[];
  };
  image: string;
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

export const portfolioData: PortfolioConfig = {
  personal: {
    fullName: "Hari Charan Sai Vignesh Dudiki",
    compactName: "Hari Charan",
    title: "B.Tech CSE Student | AI & Full Stack Development | Innovation-driven Technologist",
    college: "K L E F Deemed To Be University",
    degree: "Bachelor of Technology",
    branch: "Computer Science and Engineering (CSE)",
    graduationYear: 2029,
    email: "haricharandudiki@gmail.com",
    phone: "+91 9392212378",
    location: "Vijayawada, India",
    intro:
      "B.Tech CSE student at KL University with foundational knowledge in Python, Java, JavaScript, and software development, passionate about building practical digital solutions and modern web applications.",
    aboutBio: [
      "B.Tech CSE student with foundational knowledge of Python, Java, JavaScript, HTML5, CSS3, Data Structures and Algorithms, Object-Oriented Programming, and software development.",
      "Experienced in applying programming and problem-solving skills through academic and personal projects. Strong interest in front-end development, scripting, debugging, and building practical software solutions.",
      "Adaptable and eager to learn new technologies while contributing to collaborative software development teams."
    ],
    github: "https://github.com/HariCharan366",
    linkedin: "https://www.linkedin.com/in/dudiki-hari-charan/",
    telegram: "https://t.me/haricharan0007",
    telegramUsername: "haricharan0007",
    resumeUrl: "/Resume.pdf",
    heroImage: "/assets/images/My_Pic.png",
    aboutImage: "/assets/images/Pic.jpeg"
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#work" },
    { label: "Contact", href: "#contact" }
  ],

  // Skills section: 100% updated as per resume
  skills: {
    displayMode: "active",
    notice: "",
    categories: [
      {
        category: "Programming Languages",
        skills: ["Python", "Java", "JavaScript", "C/C++"]
      },
      {
        category: "Web Technologies",
        skills: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "Front-End Development",
          "Responsive Web Design"
        ]
      },
      {
        category: "Core Computer Science",
        skills: [
          "Data Structures & Algorithms",
          "Object-Oriented Programming (OOP)",
          "Programming Fundamentals",
          "Problem Solving",
          "Debugging",
          "Complexity Analysis"
        ]
      },
      {
        category: "OOP Concepts",
        skills: [
          "Classes & Objects",
          "Encapsulation",
          "Inheritance",
          "Polymorphism",
          "Abstraction"
        ]
      },
      {
        category: "Tools & Technologies",
        skills: [
          "Git",
          "GitHub",
          "VS Code",
          "Linux",
          "JSON",
          "REST APIs",
          "SQL / MySQL"
        ]
      },
      {
        category: "Software Development",
        skills: [
          "Software Development",
          "Scripting",
          "Testing",
          "Debugging",
          "Version Control"
        ]
      },
      {
        category: "🤝 Soft Skills",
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

  // Projects section: QuizBuilder Full-Stack with MongoDB backend
  projects: [
    {
      id: "quiz-builder",
      title: "QuizBuilder – Secure Online Examination System",
      subtitle: "Full-Stack Examination Platform & Admin Dashboard",
      description:
        "A production-grade, full-stack online examination platform engineered for secure testing. Features full-screen browser lockdown, anti-cheat violation tracking, server-side 40-question randomized sampling, certified backend evaluation against MongoDB Atlas, and a centralized multi-device Admin Dashboard with live monitoring.",
      features: [
        "Fullscreen browser lockdown & anti-cheat engine: logs warnings and auto-submits on 3 tab-switch or window-blur violations",
        "Server-side 40-question randomized sampling with answer keys shielded from client inspection",
        "Real-time progressive option auto-saving directly to MongoDB Atlas cluster during exams",
        "Certified backend score evaluation, attempt history, and instant performance breakdown",
        "Centralized Admin Portal with 9 dynamic MongoDB metrics, candidate roster management, and RFC 4180 CSV question import",
        "Decoupled full-stack architecture with JWT authentication, role-based access control, and production deployment"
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

  // Education section: updated as per resume with GPA and photos from image folder
  education: [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "K L E F Deemed To Be University",
      location: "Vijayawada, India",
      timeline: "2025 – 2029 | Pursuing",
      gpa: "9.1 / 10",
      status: "Pursuing",
      image: "/assets/images/university.jpg"
    },
    {
      degree: "Class XII",
      institution: "Sri Chaitanya Junior College",
      location: "Guntur, India",
      timeline: "2023 – 2025 | Completed",
      gpa: "8.8 / 10",
      status: "Completed",
      image: "/assets/images/college.jpg"
    },
    {
      degree: "Class X",
      institution: "Sri Chaitanya School",
      location: "Sattenapalli, India",
      timeline: "2022 – 2023 | Completed",
      gpa: "8.4 / 10",
      status: "Completed",
      image: "/assets/images/school.jpg"
    }
  ],

  certifications: {
    displayMode: "hidden",
    items: [
      {
        title: "MongoDB Node.js Developer",
        issuer: "MongoDB",
        icon: "fas fa-database",
        badge: "Verified Certification",
        description: "Certified proficiency in MongoDB document databases, CRUD operations, indexing, and building backend services with Node.js."
      },
      {
        title: "Linguaskill Business English",
        issuer: "Cambridge Assessment English",
        icon: "fas fa-language",
        badge: "Business English Proficiency",
        description: "Official Cambridge Assessment certifying business communication, professional writing, and workplace English fluency."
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
    // Endpoint for automatic email delivery to haricharandudiki@gmail.com
    formspreeEndpoint: "",
    emailjsServiceId: "service_whiax2k",
    emailjsTemplateId: "template_3h40l99",
    emailjsPublicKey: "4axInhIyZurDjQxCn"
  }
};
