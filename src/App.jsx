import React, { useState, useMemo, useRef, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import IntroAnimation from "./components/IntroAnimation";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LoadingFallback from "./components/LoadingFallback";
import CursorGlow from "./components/CursorGlow";
import SectionWrapper from "./components/SectionWrapper";
import AmbientLighting from "./components/AmbientLighting";

// Lazy loaded portfolio modules
const About = React.lazy(() => import("./components/About"));
const Skills = React.lazy(() => import("./components/Skills"));
const Projects = React.lazy(() => import("./components/Projects"));
const Experience = React.lazy(() => import("./components/Experience"));
const Contact = React.lazy(() => import("./components/Contact"));

function App() {
  const [showIntro, setShowIntro] = useState(true);

  // Setup navigation refs for smooth scrolling
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const experienceRef = useRef(null);
  const contactRef = useRef(null);

  const refs = {
    about: aboutRef,
    skills: skillsRef,
    projects: projectsRef,
    experience: experienceRef,
    contact: contactRef,
  };

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Memoized Technical Skills Dataset
  const skillsData = useMemo(() => [
    {
      category: "Frontend",
      items: ["React.js", "JavaScript", "HTML", "CSS"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "REST APIs"]
    },
    {
      category: "Databases",
      items: ["MongoDB", "PostgreSQL", "Redis"]
    },
    {
      category: "Cloud & Tools",
      items: ["AWS", "Git", "GitHub", "Render", "Postman"]
    },
    {
      category: "Other Specialties",
      items: ["Socket.IO", "Real-Time Tracking Systems", "Maps Integration", "AI Applications"]
    }
  ], []);

  // Memoized Professional Experience Dataset
  const experienceData = useMemo(() => [
    {
      id: "exp1",
      role: "Software Development Intern",
      company: "RNP Tech",
      date: "Mar 2026 – Present",
      tech: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "Mapbox"],
      situation: "PickDrop required a scalable logistics platform capable of supporting real-time driver tracking, order assignment, and location-based workflows.",
      task: "Contribute to backend development, improve real-time communication, and support logistics operations.",
      actions: [
        "Developed backend APIs using Node.js, Express.js, and MongoDB.",
        "Implemented real-time driver location synchronization using Socket.IO.",
        "Worked with Redis geospatial operations including GEOADD and GEOSEARCH for nearby driver discovery.",
        "Integrated mapping services for logistics workflows.",
        "Participated in testing, debugging, deployment, and production support."
      ],
      results: [
        "Improved real-time driver visibility.",
        "Enabled efficient location-based driver discovery.",
        "Supported logistics workflow scalability."
      ]
    },
    {
      id: "exp2",
      role: "Software Development Engineer Intern",
      company: "Code Inbound LLP",
      date: "Dec 2025 – Apr 2026",
      tech: ["Node.js", "PostgreSQL", "React.js", "Express.js", "REST APIs"],
      situation: "Client applications required image upload and storage functionality using PostgreSQL.",
      task: "Develop backend APIs and image storage workflows.",
      actions: [
        "Developed backend APIs using Node.js and PostgreSQL.",
        "Implemented Base64 image conversion, storage, and retrieval.",
        "Designed database operations for image processing workflows.",
        "Participated in React.js and Node.js full-stack development.",
        "Worked on debugging, testing, and feature implementation."
      ],
      results: [
        "Successfully delivered image storage and retrieval functionality.",
        "Improved integration between frontend and backend systems."
      ]
    },
    {
      id: "exp3",
      role: "Full Stack Developer Intern",
      company: "Chennai Metro Rail Limited (CMRL)",
      date: "Sep 2025 – Oct 2025",
      tech: ["HTML", "CSS", "JavaScript", "MySQL"],
      situation: "Attendance tracking processes required digitization and workflow improvements.",
      task: "Develop a full-stack attendance management solution.",
      actions: [
        "Built an attendance tracking system using HTML, CSS, JavaScript, and MySQL.",
        "Developed CRUD functionality.",
        "Optimized SQL queries.",
        "Collaborated with stakeholders for requirement gathering."
      ],
      results: [
        "Streamlined attendance management workflows.",
        "Improved data handling efficiency."
      ]
    },
    {
      id: "exp4",
      role: "AWS Cloud Intern",
      company: "AWS Tech Force",
      date: "Jan 2025 – Feb 2025",
      tech: ["AWS", "EC2", "S3", "RDS"],
      situation: "Required exposure to cloud deployment and infrastructure concepts.",
      task: "Learn and implement AWS cloud fundamentals.",
      actions: [
        "Worked with AWS EC2, S3, and RDS.",
        "Learned deployment workflows.",
        "Studied cloud architecture and networking basics."
      ],
      results: [
        "Gained practical cloud deployment experience.",
        "Improved understanding of cloud infrastructure."
      ]
    }
  ], []);

  // Memoized Featured Projects Dataset
  const projectsData = useMemo(() => [
    {
      id: "proj1",
      title: "PickDrop Logistics Platform",
      role: "Professional Experience Project",
      tech: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.IO", "Mapbox"],
      description: "Contributed to the development of a logistics and delivery management platform featuring real-time driver tracking, location-based operations, and order management workflows.",
      highlights: [
        "Redis geospatial driver discovery.",
        "Socket.IO real-time tracking.",
        "Backend API development.",
        "Logistics workflow implementation."
      ],
      isPrivate: true
    },
    {
      id: "proj2",
      title: "Multi-Tenant Task Management System",
      role: "Full Stack Project",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      description: "Built a scalable MERN stack application that enables multiple organizations to securely manage users, tasks, and workflows through tenant-based data isolation and role-based access control.",
      highlights: [
        "Multi-tenant architecture",
        "JWT Authentication",
        "RBAC",
        "Admin Dashboard",
        "User Dashboard",
        "CRUD Operations",
        "REST APIs"
      ],
      githubLink: "https://github.com/SSshrinivasan",
      demoLink: "#"
    },
    {
      id: "proj3",
      title: "AI-Enabled Website Chatbot",
      role: "AI & Full Stack Project",
      tech: ["React.js", "Node.js", "Express.js", "Gemini API"],
      description: "Developed a context-aware chatbot using React, Node.js, Express.js, and Gemini API to provide intelligent responses and improve user engagement.",
      highlights: [
        "AI-powered conversations",
        "Backend API integration",
        "Context-aware responses",
        "Responsive UI"
      ],
      githubLink: "https://github.com/SSshrinivasan",
      demoLink: "#"
    }
  ], []);

  return (
    <main className="bg-[#050508] min-h-screen text-zinc-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroAnimation key="intro" onComplete={() => setShowIntro(false)} />
        ) : (
          <div key="main" className="pt-16 sm:pt-20">
            {/* Global Ambient Lighting */}
            <AmbientLighting />

            {/* Interactive Global Cursor Glow Follower */}
            <CursorGlow />

            {/* Header navigation */}
            <Navbar scrollToSection={scrollToSection} refs={refs} />

            {/* Hero Banner (with canvas particles background) */}
            <Hero />

            {/* Lazy Loaded Sections inside Suspense */}
            <Suspense fallback={<LoadingFallback />}>
              <div ref={aboutRef}>
                <SectionWrapper>
                  <About />
                </SectionWrapper>
              </div>
              <div ref={skillsRef}>
                <SectionWrapper>
                  <Skills skills={skillsData} />
                </SectionWrapper>
              </div>
              <div ref={projectsRef}>
                <SectionWrapper>
                  <Projects projects={projectsData} />
                </SectionWrapper>
              </div>
              <div ref={experienceRef}>
                <SectionWrapper>
                  <Experience experience={experienceData} />
                </SectionWrapper>
              </div>
              <div ref={contactRef}>
                <SectionWrapper>
                  <Contact />
                </SectionWrapper>
              </div>
            </Suspense>

            {/* Footer */}
            <footer className="w-full py-8 text-center border-t border-zinc-900/60 bg-[#050508]/95 text-xs font-mono text-zinc-600">
              <p>© 2026 SHRINIVASAN. ALL SYSTEMS OPERATIONAL // HOSTED SECURELY.</p>
            </footer>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
