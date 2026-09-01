export const portfolioData = {
  personal: {
    name: "Dinesh S",
    title: "Computer Science Undergraduate",
    roles: [
      "Computer Science Undergraduate",
      "Full Stack Web Developer",
      "AI Enthusiast"
    ],
    bio: "Computer Science undergraduate passionate about building web applications and intelligent solutions. I enjoy working with Java, SQL, React.js, Node.js, and AI-powered technologies to turn ideas into practical applications.",
    location: "Tirupur, Tamil Nadu, India",
    phone: "7550369514",
    email: "dineshdeepak@gmail.com",

    resumeUrl: "/resume.pdf", // Configurable resume path
    socials: {
      linkedin: "https://www.linkedin.com/in/dinesh-s-6a62072b0", // Configurable link


      github: "https://github.com/Dinesh9514",
      leetcode: "https://leetcode.com/Dinesh9514"
    }
  },
  
  education: [
    {
      institution: "V.S.B. College of Engineering Technical Campus, Coimbatore",
      degree: "Bachelor of Engineering - Computer Science and Engineering (C S E)",
      duration: "2023 – 2027",
      score: "CGPA: 8.21 (as of 5th Semester)",
      isCurrent: true
    },
    {
      institution: "TNSS Gandhi Vidhyalaya Matric Higher Secondary School, Tiruppur",
      degree: "Higher Secondary | Class XII",
      duration: "2022 – 2023",
      score: "Percentage: 75.5%",
      isCurrent: false
    }
  ],

  skills: {
    programming: [
      { name: "Java", level: "Advanced" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "SQL", level: "Advanced" },
      { name: "MySQL", level: "Advanced" }
    ],
    frontend: [
      { name: "HTML", level: "Advanced" },
      { name: "CSS", level: "Advanced" },
      { name: "React.js", level: "Intermediate" },
      { name: "Bootstrap", level: "Advanced" },
      { name: "Tailwind CSS", level: "Intermediate" }
    ],
    backend: [
      { name: "Node.js", level: "Intermediate" },
      { name: "Express.js", level: "Intermediate" }
    ],
    tools: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Advanced" },
      { name: "VS Code", level: "Advanced" }
    ],
    aiAndTech: [
      { name: "Gemini API", level: "Intermediate" },
      { name: "JSON", level: "Advanced" }
    ]
  },

  internships: [
    {
      company: "SKOLAR",
      role: "Full Stack Web Development Intern",
      duration: "05/2024 - 07/2024",
      period: "3 months",
      description: "Completed a 3-month internship focused on Full Stack Web Development.",
      highlights: [
        "Gained hands-on experience in HTML, CSS, JavaScript, Bootstrap, React.js, and Node.js.",
        "Worked on full-stack web applications using real-world data, implementing backend logic and frontend interfaces to deliver meaningful, user-focused features."
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "React.js", "Node.js"]
    },
    {
      company: "PROFENNA TECHNOLOGIES",
      role: "Web Development Intern",
      duration: "02/2024 - 02/2024",
      period: "1 month",
      description: "Completed a web development internship with hands-on exposure to core web technologies.",
      highlights: [
        "Gain hands-on experience in HTML, CSS, and JavaScript.",
        "Worked with real-world datasets to derive actionable insights and present findings effectively."
      ],
      technologies: ["HTML", "CSS", "JavaScript"]
    }
  ],

  projects: [
    {
      id: "ai-navigator",
      title: "AI Course-to-Career Navigator",
      category: "AI & Full Stack",
      description: "An AI-powered Course-to-Career Navigator designed to generate personalized career roadmaps, skill-gap analysis, and project recommendations.",
      technologies: ["React", "Tailwind CSS", "Node.js", "Express.js", "Gemini 3.5 Flash", "JSON"],
      features: [
        "Personalized career guidance",
        "Career roadmap generation",
        "Skill-gap analysis",
        "Project recommendations",
        "AI-powered portfolio generation",
        "Conversational career assistance",
        "REST APIs & Authentication",
        "Interactive dashboard",
        "Progress tracking & Internship management"
      ],
      bullets: [
        "Developed an AI-powered Course-to-Career Navigator to generate personalized career roadmaps, skill-gap analysis, and project recommendations.",
        "Integrated Gemini 3.5 Flash API to deliver AI-driven career guidance, portfolio generation, and conversational career assistance.",
        "Built secure REST APIs, authentication, and an interactive dashboard with responsive visualizations for progress tracking and internship management."
      ],
      links: {
        liveDemo: "https://ai-course-to-career-navigation.onrender.com/", // Configurable Live Demo URL placeholder
        github: "https://github.com/Dinesh9514/AI-Course-to-career-navigation"    // Configurable GitHub Repo URL placeholder
      }
    }
  ],

  achievements: [
    {
      title: "Attended National Level Technical Symposium",
      organization: "Coimbatore Institute of Technology",
      date: "March 2025",
      type: "Symposium & Hackathons"
    }
  ],

  certifications: [
    {
      title: "Java",
      issuer: "EduPrep",
      verificationUrl: "#"
    },
    {
      title: "Java DSA Course - Mastering the Fundamentals and Beyond",
      issuer: "Scaler",
      verificationUrl: "#"
    },
    {
      title: "Full Stack Web Development",
      issuer: "Skolar",
      verificationUrl: "#"
    }
  ],

  languages: [
    { name: "Tamil", proficiency: "Native" },
    { name: "English", proficiency: "Intermediate" }
  ]
};
