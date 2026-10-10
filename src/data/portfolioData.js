/**
 * ====================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ====================================================================
 * Sayanth KV - MERN Stack Developer Portfolio
 */

// Helper to determine whether a link is still a placeholder
export function isPlaceholderUrl(val) {
  if (!val) return true;
  const lower = val.toLowerCase().trim();
  return (
    lower.includes("example.com") ||
    lower.includes("your-username") ||
    lower.includes("yourusername") ||
    lower.includes("placeholder")
  );
}

// Helper to format external URLs safely (ensures https:// prefix)
export function formatExternalUrl(url) {
  if (!url) return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("mailto:")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const personalInfo = {
  name: "Sayanth KV",
  monogram: "SKV",
  role: "MERN Stack Developer Intern",
  headline: "MERN Stack Developer | Building Modern Web Experiences",
  location: "Kannur, Kerala, India",
  trainingInstitute: "Softoniics / Softroniics, Calicut",
  university: "Yenepoya (Deemed to be University), Bangalore",
  degree: "Bachelor of Computer Applications (BCA)",
  educationPeriod: "2023–2026",
  trainingPeriod: "Started 5 June 2026 (6-Month Full Stack Program)",
  goal: "To grow as a full-stack developer, build practical web applications, and contribute to real-world software projects.",

  // Contact Details
  email: "sayanthsajeev363@gmail.com",
  github: "https://github.com/sayanthkv",
  linkedin: "https://www.linkedin.com/in/sayanth-thedeveloper",

  heroDescription: "I'm a developer focused on building responsive, user-friendly web applications using React, Node.js, Express, and MongoDB. I enjoy turning ideas into functional products and continuously improving my full-stack development skills.",

  aboutDescription: "I'm Sayanth KV, a MERN Stack Developer Intern based in Kannur, Kerala. I have a BCA background and am developing my skills in full-stack web development through practical projects and structured training. I work with React, Node.js, Express, MongoDB, and REST APIs to build responsive interfaces and functional backend services. My goal is to keep learning, solve real problems, and develop applications that provide a good user experience.",

  aboutHighlights: [
    {
      id: "fullstack",
      title: "Full-Stack Development",
      description: "Connecting dynamic React user interfaces with structured Node.js & Express server-side architectures.",
      icon: "Layers"
    },
    {
      id: "responsive",
      title: "Responsive UI Development",
      description: "Crafting fluid, mobile-first web designs with clean CSS, modern component layouts, and intuitive ergonomics.",
      icon: "Layout"
    },
    {
      id: "apis",
      title: "REST API Integration",
      description: "Architecting CRUD operations and consuming RESTful endpoints with structured error handling and Mongoose models.",
      icon: "Network"
    }
  ]
};

export const skillsData = {
  frontend: [
    { name: "HTML5", category: "Markup", icon: "FileCode" },
    { name: "CSS3", category: "Styling", icon: "Palette" },
    { name: "JavaScript (ES6+)", category: "Language", icon: "Code" },
    { name: "React.js", category: "Library", icon: "Atom" },
    { name: "Bootstrap", category: "CSS Framework", icon: "Boxes" },
    { name: "Tailwind CSS", category: "Utility CSS", icon: "Wind" },
    { name: "Responsive Web Design", category: "Layout", icon: "Smartphone" }
  ],
  backend: [
    { name: "Node.js", category: "Runtime", icon: "Server" },
    { name: "Express.js", category: "Web Framework", icon: "Cpu" },
    { name: "REST APIs", category: "Architecture", icon: "ArrowLeftRight" },
    { name: "CRUD Operations", category: "Data Flow", icon: "Database" },
    { name: "API Integration", category: "Networking", icon: "Workflow" }
  ],
  database: [
    { name: "MongoDB", category: "NoSQL Database", icon: "DatabaseZap" },
    { name: "Mongoose", category: "ODM Modeling", icon: "TableProperties" }
  ],
  toolsAndDesign: [
    { name: "Git", category: "Version Control", icon: "GitBranch" },
    { name: "GitHub", category: "Collaboration", icon: "FolderGit2" },
    { name: "VS Code", category: "Code Editor", icon: "Terminal" },
    { name: "Figma", category: "Design System", icon: "Figma" },
    { name: "UI/UX Fundamentals", category: "Design Thinking", icon: "Sparkles" }
  ]
};

export const projectsData = [
  {
    id: "fragranzia",
    title: "Fragranzia — E-commerce Website",
    badge: "Full-Stack E-Commerce",
    status: "Completed Prototype",
    description: "A fragrance shopping experience featuring product listings, individual product pages, category information, pricing, discount displays, quantity controls, and a responsive storefront.",
    technologies: ["React", "JavaScript", "CSS", "Node.js", "Express", "MongoDB"],
    mockupType: "ecommerce",
    keyHighlights: [
      "Product catalogue with responsive card grid",
      "Dynamic pricing calculation & discount badges",
      "Interactive cart quantity adjustments",
      "Clean dark-luxe fragrance branding aesthetic"
    ],
    liveDemoUrl: null, // [PLACEHOLDER: Add your hosted link (e.g. Vercel/Netlify)]
    githubUrl: null // [PLACEHOLDER: Add your GitHub repository link]
  },
  {
    id: "dashtar",
    title: "Dashtar — E-commerce Admin Dashboard",
    badge: "Admin & Operations",
    status: "Completed Project",
    description: "An administrative dashboard for managing products, categories, customers, and orders, with product editing, image uploads, category relationships, and status management.",
    technologies: ["React", "React Router", "Axios", "Node.js", "Express", "MongoDB", "Mongoose"],
    mockupType: "dashboard",
    keyHighlights: [
      "Multi-metric admin dashboard summary",
      "Product catalog management with category filters",
      "Order status workflow & customer management",
      "Axios-driven RESTful communication with Express"
    ],
    liveDemoUrl: null, // [PLACEHOLDER: Add your hosted link]
    githubUrl: null // [PLACEHOLDER: Add your GitHub repository link]
  }
];

export const educationTimeline = [
  {
    type: "education",
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Yenepoya (Deemed to be University), Bangalore",
    period: "2023–2026",
    status: "In Progress (Undergraduate)",
    summary: "Undergraduate degree focusing on core computer science concepts, object-oriented programming, data structures, database management systems, and software engineering principles.",
    focusAreas: ["Computer Applications", "Web Technologies", "Database Management", "Software Architecture"]
  },
  {
    type: "training",
    title: "MERN Full Stack Development",
    institution: "Softoniics / Softroniics, Calicut",
    period: "Started 5 June 2026 (6-Month Training Program)",
    status: "Active Professional Training",
    summary: "Intensive 6-month hands-on full-stack development internship focusing on engineering modern web applications from frontend interfaces to backend servers and database schemas.",
    technologiesCovered: [
      "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Figma/UI/UX",
      "JavaScript", "React", "Node.js", "Express", "MongoDB", "Mongoose"
    ]
  }
];

export const developerJourney = [
  {
    step: "01",
    title: "Building Practical Projects",
    summary: "Learning by building actual applications like e-commerce storefronts, admin management dashboards, and recruitment platforms rather than just following passive tutorials.",
    icon: "Rocket"
  },
  {
    step: "02",
    title: "Backend Development & Database Integration",
    summary: "Mastering server-side programming with Node.js and Express, defining clean Mongoose schemas, and handling persistent MongoDB storage with ACID principles in mind.",
    icon: "Server"
  },
  {
    step: "03",
    title: "Working with REST APIs",
    summary: "Designing predictable HTTP REST routes (GET, POST, PUT, DELETE), implementing error handling middleware, and cleanly parsing JSON payloads across the stack.",
    icon: "Globe"
  },
  {
    step: "04",
    title: "Code Quality & Responsive Design",
    summary: "Refining component hierarchy in React, practicing clean code conventions, mobile-first design thinking, and ensuring consistent user experiences across devices.",
    icon: "CheckCircle"
  },
  {
    step: "05",
    title: "Preparing for Real-World Opportunities",
    summary: "Developing developer workflows with Git, mastering agile iterations, learning team collaboration patterns, and building a portfolio that represents authentic skills.",
    icon: "Briefcase"
  }
];
