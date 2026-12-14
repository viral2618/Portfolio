/* ===== EDIT THIS FILE: all your portfolio content lives here =====
   - Put your project images in:  public/images/ (or public/images/projects/)
     then set image: "/images/your-image.png" on a project.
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
      t: "GullyCast",
      d: "Live cricket streaming platform with real-time scores and community features",
      y: "2026",
      tag: "Live Platform",
      tags: ["Next.js", "TypeScript", "Node.js", "Socket.IO", "Supabase"],
      c: ["#ffd84a", "#1f2dff"],
      image: "/images/gullycast.png",
      role: "Full Stack Developer",
      res: [
        ["Live", "Match streaming"],
        ["Real-time", "Score updates"],
        ["AI", "Commentary & chat"],
      ],
      story: [
        "The problem",
        "Local cricket tournaments and turf matches usually lack centralized streaming, live scorecards, match statistics, and digital audience engagement.",
      ],
      work: [
        "What I built",
        "Built a full-stack cricket platform with live streaming, ball-by-ball score management, interactive scorecards, highlights, and team discovery. Implemented real-time spectator chat and synchronized match updates with Socket.IO, and added AI-powered commentary for engaging match experiences.",
      ],
    },
    {
      t: "TwoSoul",
      d: "Couple connection app for shared memories, games, and daily engagement",
      y: "2025",
      tag: "Product App",
      tags: ["Product", "Full Stack", "Interactive UI", "Real-time"],
      c: ["#f9a8d4", "#1f2dff"],
      image: "/images/twosoul.png",
      role: "Full Stack Developer",
      res: [
        ["Shared", "Couple space"],
        ["Fun", "Interactive games"],
        ["Daily", "Engagement"],
      ],
      story: [
        "The problem",
        "Couples often struggle to maintain meaningful engagement due to busy schedules, repetitive routines, and limited interactive activities.",
      ],
      work: [
        "What I built",
        "Designed and developed TwoSoul, a relationship-focused app with partner connection, shared memory timelines, interactive couple games, personalized activities, and daily engagement flows to help couples stay connected through meaningful shared experiences.",
      ],
    },
    {
      t: "ChaosRush",
      d: "3D racing game focused on responsive controls and immersive gameplay",
      y: "2024",
      tag: "3D Game",
      tags: ["Game Dev", "3D", "Physics", "Gameplay"],
      c: ["#fbbf24", "#1f2dff"],
      image: "/images/chaos-rush.png",
      role: "Game Developer",
      res: [
        ["3D", "Racing environment"],
        ["Smooth", "Vehicle controls"],
        ["Immersive", "Gameplay loop"],
      ],
      story: [
        "The problem",
        "The goal was to create an engaging racing experience with responsive driving, immersive environments, and satisfying race progression.",
      ],
      work: [
        "What I built",
        "Developed ChaosRush, a 3D racing game with vehicle movement, acceleration/braking/steering controls, collision handling, race progression, and HUD elements like speed and lap tracking. Focused on responsive gameplay and an immersive racing feel.",
      ],
    },
    {
      t: "FitBuddy AI",
      d: "AI fitness companion for workouts, nutrition, and progress tracking",
      y: "2025",
      tag: "AI Fitness",
      tags: ["AI", "Fitness", "Full Stack", "Personalization"],
      c: ["#86efac", "#1f2dff"],
      image: "/images/fitbuddy-ai.png",
      role: "Full Stack Developer",
      res: [
        ["Personalized", "Plans"],
        ["Track", "Progress & goals"],
        ["AI", "Fitness guidance"],
      ],
      story: [
        "The problem",
        "People struggle to build consistent workout and nutrition routines that match their goals, experience, and daily schedule.",
      ],
      work: [
        "What I built",
        "Built FitBuddy AI as an intelligent fitness companion with user profiles, workout planning, nutrition guidance, and progress tracking. Added AI-assisted fitness support for personalized recommendations and a simple, motivating user experience.",
      ],
    },
    {
      t: "AI Question Generation",
      d: "RAG-based system that generates contextual questions from documents",
      y: "2025",
      tag: "RAG + AI",
      tags: ["RAG", "LLM", "Embeddings", "Vector Search", "AI"],
      c: ["#c4b5fd", "#1f2dff"],
      image: "/images/ai-qgen.png",
      role: "Applied AI Developer",
      company: true,
      res: [
        ["RAG", "Context-grounded output"],
        ["Auto", "Question generation"],
        ["Structured", "Assessments"],
      ],
      story: [
        "The problem",
        "Creating quality questions from learning material manually is slow and makes it hard to generate assessments at scale.",
      ],
      work: [
        "What I built",
        "Developed an AI-powered question generation pipeline using Retrieval-Augmented Generation. Implemented document ingestion, chunking, embedding generation, semantic retrieval, and LLM-based generation to produce human-like, context-aware questions and structured assessment outputs grounded in source documents.",
      ],
    },
    {
      t: "Face Recognition System",
      d: "AI-based biometric attendance and identity verification system",
      y: "2026",
      tag: "Computer Vision",
      tags: ["Node.js", "Python", "RetinaFace", "ArcFace", "ONNX"],
      c: ["#7dd3fc", "#1f2dff"],
      image: "/images/face-recognition.png",
      role: "Full Stack Developer",
      company: true,
      res: [
        ["512-D", "Face embeddings"],
        ["Fast", "Identity matching"],
        ["Secure", "Verification flow"],
      ],
      story: [
        "The problem",
        "Manual identity verification and attendance can be slow and error-prone in environments that need fast, reliable identity processing.",
      ],
      work: [
        "What I built",
        "Built and deployed an enterprise face recognition system end-to-end using RetinaFace for detection and ArcFace for recognition. Built a separated recognition-service architecture for detection, alignment, 512-dimensional embedding generation, and identity matching, integrated with a Node.js/TypeScript application through HTTP APIs and ONNX Runtime inference.",
      ],
    },
    {
      t: "Defenda",
      d: "E-commerce application built end-to-end",
      y: "2026",
      tag: "E-Commerce",
      tags: ["React", "Node.js", "MongoDB", "E-Commerce"],
      c: ["#fca5a5", "#1f2dff"],
      image: "/images/defenda.png",
      role: "Full Stack Developer",
      res: [
        ["E-commerce", "Platform"],
        ["End-to-end", "Developed"],
        ["Full Stack", "Application"],
      ],
      story: [
        "The problem",
        "Building a complete e-commerce platform from product catalog to checkout and payments.",
      ],
      work: [
        "What I built",
        "Developed Defenda, a full-stack e-commerce application end-to-end. Built product browsing, cart, checkout, payment integration, and admin dashboard with React frontend and Node.js/MongoDB backend.",
      ],
    },
    {
      t: "Hostel Management System",
      d: "Enterprise platform for hostel records, rooms, and allocations",
      y: "2026",
      tag: "Enterprise App",
      tags: ["Angular 17", "Fastify", "MongoDB", "SQL", "PrimeNG"],
      c: ["#fca5a5", "#1f2dff"],
      image: "/images/hostel-management.png",
      role: "Full Stack Developer",
      company: true,
      res: [
        ["End-to-end", "Hostel operations"],
        ["REST", "API workflows"],
        ["Admin", "Management UI"],
      ],
      story: [
        "The problem",
        "Manual hostel operations create administrative overhead, duplicate records, and make it difficult to track student accommodation.",
      ],
      work: [
        "What I built",
        "Built and deployed an enterprise hostel management module end-to-end for student records, room management, allocations, and administrative workflows. Built Angular 17 + PrimeNG interfaces and integrated REST APIs with Node.js/Fastify backend services connected to MongoDB and SQL.",
      ],
    },
    {
      t: "Stackwise",
      d: "AI-powered learning assistant for clear, conversational explanations",
      y: "2025",
      tag: "AI Learning",
      tags: ["Groq", "Llama", "Next.js", "React", "AI Tutor"],
      c: ["#4dffb5", "#2a1fff"],
      image: "/images/stackwise.png",
      role: "Full Stack Developer",
      res: [
        ["LLM", "Powered tutor"],
        ["Real-time", "AI responses"],
        ["Smart", "Concept explanations"],
      ],
      story: [
        "The problem",
        "Traditional learning platforms often give static content, while students need interactive explanations, examples, and quick clarification.",
      ],
      work: [
        "What I built",
        "Developed and deployed an AI learning assistant using Groq API and Llama-based language models. Built the conversational learning flow where user queries are processed through backend prompt workflows and returned as contextual, easy-to-understand explanations in an interactive interface.",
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
