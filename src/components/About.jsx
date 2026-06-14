import { motion } from "framer-motion";
import { FiCpu, FiTrendingUp, FiActivity, FiLayers } from "react-icons/fi";

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  const capabilities = [
    {
      icon: <FiCpu className="text-cyan-400 text-xl" />,
      title: "Real-Time Tracking Systems",
      desc: "Architected event-driven socket pipelines with sub-second driver updates."
    },
    {
      icon: <FiLayers className="text-purple-400 text-xl" />,
      title: "Full-Stack Logistics Apps",
      desc: "Specialized in booking engines, route optimization, and multi-tenant systems."
    },
    {
      icon: <FiActivity className="text-pink-400 text-xl" />,
      title: "Backend Optimization",
      desc: "Engineered Redis caching layer strategies to reduce database load."
    },
    {
      icon: <FiTrendingUp className="text-indigo-400 text-xl" />,
      title: "Cloud Infrastructure",
      desc: "Experienced with deployment configurations, dockerization, and AWS stacks."
    }
  ];

  return (
    <section className="relative w-full py-24 bg-[#050508]/85 border-t border-zinc-900/60 overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <span className="font-mono text-xs text-purple-400 uppercase tracking-[0.3em] font-semibold">01 // IDENTITY</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-space text-white tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto md:mx-0 rounded" />
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Column */}
          <div className="lg:col-span-6 space-y-6 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 font-space">
              Engineering Scalable Systems and Intelligent Interfaces
            </h3>
            
            <p className="text-zinc-400 leading-relaxed font-outfit text-base sm:text-lg">
              I am a Software Developer specialized in the MERN Stack, React.js, Node.js, MongoDB, PostgreSQL, Redis, Socket.IO, and cloud environments. My passion lies in constructing high-performance web applications, complex backend APIs, logistics engines, and automated AI pipelines.
            </p>

            <p className="text-zinc-400 leading-relaxed font-outfit text-base sm:text-lg">
              Through my work in real-time tracking, S3 data integration, and AWS cloud management, I strive to design applications that are optimized, secure, and deliver an exceptional user experience.
            </p>

            {/* Quick Tech Badges */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
              {["React 19", "Socket.IO", "Redis", "MERN Stack", "PostgreSQL", "AWS"].map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1 text-xs font-mono rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-300"
                >
                  #{tech}
                </span>
              ))}
            </div>
          </div>

          {/* Cards Column */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={cardVariants}
                custom={i}
                whileHover={{ y: -5, borderColor: "rgba(34, 211, 238, 0.25)" }}
                className="bg-zinc-950/60 border border-zinc-800 p-5 rounded-2xl backdrop-blur-sm transition-all duration-300 text-left"
              >
                <div className="p-3 bg-zinc-900/80 border border-zinc-800 rounded-xl w-fit mb-4">
                  {cap.icon}
                </div>
                <h4 className="text-zinc-200 font-space font-bold text-base mb-2">{cap.title}</h4>
                <p className="text-zinc-500 font-outfit text-sm leading-relaxed">{cap.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
