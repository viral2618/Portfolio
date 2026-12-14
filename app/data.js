/* ===== EDIT THIS FILE: all your portfolio content lives here =====
   - Put your project images in:  public/images/projects/
     then set image: "/images/projects/your-image.jpg" on a project.
   - Put your resume PDF in:      public/resume.pdf
     (the "Download resume" button already points there)
   - After editing, run: npm install  then  npm run dev
*/
export const C = {
  name: ["Viral", "Makwana"],
  initials: "VM",
  email: "viralmak32@gmail.com",
  city: "Mumbai, India",
  intro:
    "Full Stack Developer building fast, real-world products from clean UI to solid APIs.",
  badge: "Open to work • Available now • ",
  skills: [
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "Node.js",
    "Express.js",
    "Fastify",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "Socket.IO",
    "REST APIs",
  ],
  about:
    "I’m a Full Stack Developer based in Mumbai with hands-on experience building production web apps using Angular, React, Next.js, Node.js, Fastify, Express.js, MongoDB, and SQL. I enjoy turning real problems into reliable products — from clean interfaces to secure APIs, real-time systems, and well-designed databases.",
  stats: [
    [1, "+", "Years of experience"],
    [10, "+", "Projects built"],
    [3, "", "Production apps shipped"],
    [8.6, "", "B.Sc. IT CGPA"],
  ],
  projects: [
    {
      t: "Gullycast",
      d: "Real-time cricket streaming platform with live scoring and AI commentary",
      y: "2026",
      tags: ["Next.js", "React Native", "Socket.IO", "Redis"],
      c: ["#ffd84a", "#1f2dff"],
      image: "/images/gullycast.png",
      role: "Full Stack Developer",
      res: [
        ["Live", "Real-time scoring"],
        ["Multi", "Camera HLS streaming"],
        ["AI", "Generated commentary"],
      ],
      story: [
        "The problem",
        "Local cricket matches lacked an easy way to stream games, share live scores, and keep viewers engaged in real time.",
      ],
      work: [
        "What I did",
        "Built a real-time platform using Next.js, React Native, Node.js, Socket.IO, and Redis Pub/Sub. Implemented live scoring, AI-generated commentary, Firebase integration, and multi-camera HLS streaming.",
      ],
    },
    {
      t: "Stackwise",
      d: "DSA learning platform with algorithm visualizers and an AI tutor",
      y: "2025",
      tags: ["Next.js", "Turborepo", "Groq/Llama", "React"],
      c: ["#4dffb5", "#2a1fff"],
      image: "/images/stackwise.png",
      role: "Full Stack Developer",
      res: [
        ["25+", "Algorithm visualizers"],
        ["AI", "Tutor powered by LLM"],
        ["1", "Unified learning platform"],
      ],
      story: [
        "The problem",
        "Learning data structures and algorithms is often abstract, making it hard for students to connect concepts with how algorithms actually work.",
      ],
      work: [
        "What I did",
        "Built a DSA learning platform with 25+ interactive algorithm visualizers and an AI tutor using Next.js, React, Turborepo, and Groq/Llama to make concepts easier to understand.",
      ],
    },
    {
      t: "Face Recognition Attendance",
      d: "Attendance and identity verification module using face recognition",
      y: "2026",
      tags: ["Node.js", "Angular", "Fastify", "AI"],
      c: ["#7dd3fc", "#1f2dff"],
      image: "/images/face-recognition.png",
      role: "Full Stack Developer",
      res: [
        ["Secure", "Identity verification"],
        ["Fast", "Attendance flow"],
        ["API", "Integrated services"],
      ],
      story: [
        "The problem",
        "Manual attendance and identity checks were slow and error-prone, needing a faster and more reliable verification flow.",
      ],
      work: [
        "What I did",
        "Built a face recognition module for attendance and identity verification at IDCLE. Integrated recognition services with Node.js/Fastify APIs for enrollment and verification, and connected Angular workflows to backend services.",
      ],
    },
    {
      t: "Hostel Management",
      d: "System for managing occupants, rooms, and allocations",
      y: "2026",
      tags: ["Angular", "Node.js", "MongoDB", "SQL"],
      c: ["#fca5a5", "#1f2dff"],
      image: "/images/hostel-management.png",
      role: "Full Stack Developer",
      res: [
        ["End-to-end", "Room allocations"],
        ["REST", "Backend APIs"],
        ["Clean", "Admin workflows"],
      ],
      story: [
        "The problem",
        "Managing hostel occupants, rooms, and allocations manually made operations messy and hard to track.",
      ],
      work: [
        "What I did",
        "Developed a hostel management module at IDCLE for occupants, rooms, and allocations. Built REST APIs using Node.js/Fastify with MongoDB and SQL, and delivered Angular interfaces for daily operations.",
      ],
    },
    {
      t: "FitBuddy AI",
      d: "AI-powered fitness companion for smarter training and guidance",
      y: "2025",
      tags: ["React", "Next.js", "AI", "Node.js"],
      c: ["#86efac", "#1f2dff"],
      image: "/images/fitbuddy-ai.png",
      role: "Full Stack Developer",
      res: [
        ["AI", "Personalized guidance"],
        ["Simple", "Workout tracking"],
        ["Web", "Responsive experience"],
      ],
      story: [
        "The problem",
        "People often struggle to stay consistent with fitness because plans feel generic and progress is hard to track.",
      ],
      work: [
        "What I did",
        "Built FitBuddy AI as a fitness-focused web app with an intuitive interface and AI-assisted guidance, focused on making fitness planning simple and engaging.",
      ],
    },
    {
      t: "AI QGen",
      d: "AI tool for generating questions quickly and efficiently",
      y: "2025",
      tags: ["Next.js", "AI", "TypeScript", "Node.js"],
      c: ["#c4b5fd", "#1f2dff"],
      image: "/images/ai-qgen.png",
      role: "Full Stack Developer",
      res: [
        ["AI", "Question generation"],
        ["Fast", "Content workflow"],
        ["Easy", "User experience"],
      ],
      story: [
        "The problem",
        "Creating quality questions manually takes time and slows down content and assessment workflows.",
      ],
      work: [
        "What I did",
        "Built AI QGen to generate questions with an AI-powered workflow and a clean interface, helping speed up content and assessment creation.",
      ],
    },
    {
      t: "TwoSoul",
      d: "A modern web experience built with a clean, engaging UI",
      y: "2025",
      tags: ["React", "Next.js", "UI", "Frontend"],
      c: ["#f9a8d4", "#1f2dff"],
      image: "/images/twosoul.png",
      role: "Full Stack Developer",
      res: [
        ["Clean", "User interface"],
        ["Responsive", "Across devices"],
        ["Smooth", "User flow"],
      ],
      story: [
        "The problem",
        "The project needed a polished digital presence with a clear, engaging user experience.",
      ],
      work: [
        "What I did",
        "Designed and developed TwoSoul with a focus on clean visuals, responsive layout, and smooth user interactions.",
      ],
    },
    {
      t: "Chaos Rush",
      d: "A fast-paced interactive web game/project with engaging visuals",
      y: "2024",
      tags: ["JavaScript", "Game", "UI", "Web"],
      c: ["#fbbf24", "#1f2dff"],
      image: "/images/chaos-rush.png",
      role: "Developer",
      res: [
        ["Fun", "Interactive gameplay"],
        ["Fast", "Responsive controls"],
        ["Web", "Playable experience"],
      ],
      story: [
        "The problem",
        "The goal was to create an engaging, fast-paced interactive experience that feels fun and responsive.",
      ],
      work: [
        "What I did",
        "Built Chaos Rush with a focus on interactive gameplay, responsive controls, and an engaging web experience.",
      ],
    },
  ],
  services: [
    [
      "Frontend development",
      "Responsive, accessible interfaces that feel fast and polished.",
      "React, Next.js, Angular, TypeScript, Tailwind CSS",
    ],
    [
      "Backend development",
      "Secure APIs and server-side systems built for real products.",
      "Node.js, Express.js, Fastify, REST APIs, JWT, RBAC",
    ],
    [
      "Real-time & integrations",
      "Live features, third-party services, and reliable data flow.",
      "Socket.IO, Redis, Firebase, Razorpay, Prisma",
    ],
    [
      "Database design",
      "Clean schemas and queries that keep apps quick and scalable.",
      "MongoDB, PostgreSQL, SQL, Redis",
    ],
  ],
  exp: [
    [
      "Aug 2025 – Present",
      "Full Stack Developer",
      "IDCLE – Intellicraft",
      "Built a face recognition attendance module, hostel management workflows, REST APIs with Fastify/Node.js, and Angular interfaces integrated with backend services.",
    ],
    [
      "Nov 2025 – Jul 2026",
      "Full Stack Developer",
      "Za-charity Feed Foundation",
      "Built a production Next.js PWA, REST APIs for Flutter clients, Redis caching, Firebase notifications, background sync, and GPS-based search.",
    ],
    [
      "Jul 2024 – Aug 2025",
      "Backend Developer",
      "Meliorate",
      "Developed production REST APIs with Node.js/Express, designed MongoDB schemas, optimized queries, and implemented JWT authentication with RBAC.",
    ],
    [
      "Aug 2021 – May 2025",
      "B.Sc. Information Technology",
      "Nirmala Memorial Foundation College",
      "Graduated with a CGPA of 8.6, building a strong foundation in software development and computer science.",
    ],
  ],
  quotes: [
    [
      "I like building products that are simple on the surface and solid underneath — clean UI, reliable APIs, and details that make software feel trustworthy.",
      "Viral Makwana",
      "Full Stack Developer",
    ],
    [
      "From real-time features to production APIs, I care about shipping work that actually solves the problem and holds up in the real world.",
      "Viral Makwana",
      "Full Stack Developer",
    ],
  ],
  links: [
    ["LinkedIn", "https://www.linkedin.com/in/viral-makwana-01444b31a"],
    ["GitHub", "https://github.com/viral2618"],
    ["Résumé", "/resume/Viral_Makwana_Resume.pdf"],
  ],
};
