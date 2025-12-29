
import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Kunal Kumar",
  title: "Full Stack Web Developer (MERN) | Computer Science Student",
  bio: "Building scalable, user-centered web applications with modern technologies.",
  about: "I am an enthusiastic final-year Computer Science student at Iqra University with strong expertise in Full Stack Web Development (MERN). I have hands-on experience in JavaScript, C++, Python, and database systems such as MongoDB, MySQL, and Firebase. I am passionate about building scalable, user-friendly applications and continuously learning new technologies. I am known for my disciplined work ethic, strong problem-solving mindset, and ability to deliver projects from concept to deployment.",
  email: "kr516204@gmail.com",
  location: "Karachi, Pakistan",
  github: "https://github.com/kunalkumar3",
  linkedin: "https://linkedin.com/in/kunal-kumar-488349329",
  skills: [
    { name: "JavaScript (ES6+)", category: "Frontend" },
    { name: "TypeScript", category: "Frontend" },
    { name: "React.js", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Bootstrap", category: "Frontend" },
    { name: "HTML5 & CSS3", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "C++", category: "Backend" },
    { name: "MongoDB", category: "Database" },
    { name: "MySQL", category: "Database" },
    { name: "Firebase", category: "Database" },
    { name: "Supabase", category: "Database" },
    { name: "Git & GitHub", category: "DevOps" },
    { name: "Postman", category: "DevOps" },
    { name: "Docker (Basics)", category: "DevOps" }
  ],
  experience: [
    {
      company: "Folio",
      role: "React Developer",
      period: "Nov 2025 – Present",
      description: [
        "Building modern, responsive user interfaces using React.js and TypeScript.",
        "Implementing complex state management solutions with Redux and Context API.",
        "Optimizing application performance through code splitting and lazy loading.",
        "Collaborating with design and backend teams to deliver seamless user experiences."
      ],
      skills: ["React.js", "TypeScript", "Redux", "Tailwind CSS", "Performance Optimization"]
    },
    {
      company: "CodeCrafters Software Solutions",
      role: "Junior Web Developer (Remote Intern)",
      period: "Feb 2025 – Oct 2025",
      description: [
        "Contributed to a task management web app using Next.js and Firebase.",
        "Implemented responsive UI components with Tailwind CSS.",
        "Improved performance using client-side caching techniques."
      ],
      skills: ["Next.js", "Firebase", "Tailwind CSS", "Caching"]
    },
    {
      company: "Arch Technologies, Karachi",
      role: "MERN Stack Intern",
      period: "June 2024 – Jan 2025",
      description: [
        "Assisted in developing and debugging full-stack web applications using React.js, Node.js, Express.js, and MongoDB.",
        "Collaborated with senior developers on API integration, user authentication, and frontend optimization."
      ],
      skills: ["React", "Node.js", "MongoDB", "Express", "API Integration"]
    }
  ],
  projects: [
    {
      title: "MeetUP",
      description: "Designed and deployed a scalable social networking platform featuring post creation, interactive newsfeed, likes, comments, user profiles, and real-time chat functionality.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1470&auto=format&fit=crop",
      tech: ["MERN Stack", "Socket.io"],
      github: "https://github.com/kunalkumar3/meetup",
      live: "https://meetup-social.vercel.app"
    },
    {
      title: "MediCare Pro",
      description: "Developed a role-based hospital ERP system with modules for appointment scheduling, patient and doctor records, admin workflows, billing management, and secure CRUD operations.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1453&auto=format&fit=crop",
      tech: ["Python"],
      github: "https://github.com/kunalkumar3/medicare-pro",
      live: "#"
    },
    {
      title: "TaskFlow Manager",
      description: "A high-performance task management web application built during intern phase featuring real-time updates and cloud storage integration.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1472&auto=format&fit=crop",
      tech: ["Next.js", "Firebase", "Tailwind"],
      github: "https://github.com/kunalkumar3/taskflow",
      live: "#"
    },
    {
      title: "Crypto-Pulse Dashboard",
      description: "A real-time cryptocurrency analytics platform that visualizes market trends, price fluctuations, and portfolio performance using live API streams.",
      image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=1470&auto=format&fit=crop",
      tech: ["React.js", "Recharts", "Node.js"],
      github: "https://github.com/kunalkumar3/crypto-pulse",
      live: "#"
    },
    {
      title: "UrbanStay",
      description: "A comprehensive property rental marketplace featuring secure payments, map-based search, user reviews, and an intuitive host dashboard.",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1470&auto=format&fit=crop",
      tech: ["MERN Stack", "Stripe", "Mapbox"],
      github: "https://github.com/kunalkumar3/urbanstay",
      live: "#"
    },
    {
      title: "DevFlow API",
      description: "A robust Backend-as-a-Service (BaaS) providing developers with instant REST endpoints for portfolio management, contact forms, and content distribution.",
      image: "https://images.unsplash.com/photo-1623479322729-28b25c16b011?q=80&w=1470&auto=format&fit=crop",
      tech: ["Node.js", "Express", "MongoDB", "Swagger"],
      github: "https://github.com/kunalkumar3/devflow-api",
      live: "#"
    }
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science (BSCS)",
      institution: "Iqra University, Karachi",
      year: "Nov 2022 – Present",
      details: "Current CGPA: 3.67"
    }
  ],
  certifications: [
    {
      name: "MERN Stack Development",
      issuer: "Saylani IT Mass Training Program",
      date: "2024",
      link: "#"
    },
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services (AWS) & Google",
      date: "June 29, 2025",
      link: "#"
    }
  ],
  coreCompetencies: [
    "RESTful API Development",
    "Responsive Web Design",
    "Authentication (JWT/Firebase Auth)",
    "Database Design & Optimization",
    "Version Control (Git)",
    "Agile Development"
  ],
  areasOfInterest: [
    "Full Stack Web Development",
    "UI/UX Design",
    "Cloud Integration",
    "AI-driven Web Applications",
    "Real-time Applications",
    "Mobile-First Design"
  ]
};
