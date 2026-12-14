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
      image: "",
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
      t: "Defenda",
      d: "Full-stack e-commerce platform with payments and admin workflows",
      y: "2025",
      tags: ["Next.js", "Express.js", "PostgreSQL", "Razorpay"],
      c: ["#ff7a59", "#1f2dff"],
      image: "",
      role: "Full Stack Developer",
      res: [
        ["End-to-end", "Store + admin"],
        ["Secure", "Razorpay payments"],
        ["Fast", "Product discovery"],
      ],
      story: [
        "The problem",
        "The business needed a reliable online store with smooth product discovery, secure checkout, and simple admin management.",
      ],
      work: [
        "What I did",
        "Developed the customer and admin workflows using Next.js, Express.js, and PostgreSQL. Integrated Razorpay for payments and built product discovery and order management flows.",
      ],
    },
    {
      t: "Stackwise",
      d: "DSA learning platform with algorithm visualizers and an AI tutor",
      y: "2025",
      tags: ["Next.js", "Turborepo", "Groq/Llama", "React"],
      c: ["#4dffb5", "#2a1fff"],
      image: "",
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
      t: "Za-charity PWA",
      d: "Production PWA for charity operations with mobile API support",
      y: "2025",
      tags: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
      c: ["#ff8fd0", "#1f2dff"],
      image: "",
      role: "Full Stack Developer",
      res: [
        ["PWA", "Production app"],
        ["REST", "APIs for Flutter"],
        ["GPS", "Location-based search"],
      ],
      story: [
        "The problem",
        "The team needed a reliable app for charity operations with authenticated access, mobile support, and location-aware features.",
      ],
      work: [
        "What I did",
        "Built a production PWA using Next.js, TypeScript, Redux Toolkit, and JWT auth. Developed REST APIs for Flutter clients with Node.js/Express, added Redis caching, Firebase notifications, background sync, and GPS-based search with MongoDB + Prisma.",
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
