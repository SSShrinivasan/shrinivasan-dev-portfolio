import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";
import TypingText from "./TypingText";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 90, damping: 16 },
    },
  };

  return (
    <section className="relative min-h-screen w-full bg-[#050508] text-zinc-100 overflow-hidden flex items-center py-12 md:py-20 lg:py-0">
      {/* 60fps Canvas Particle Network */}
      <ParticleBackground />

      {/* Ambient background glows */}
      <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_80%,#050508_100%)] pointer-events-none" />

      {/* Main Responsive Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-20 min-h-screen">
          
          {/* Right Column (Hero Image) - Placed first in source so order classes control placement (above text on mobile, right side on desktop) */}
          <div className="flex justify-center items-center order-1 lg:order-2 relative py-4 lg:py-0">
            {/* Glowing background circles behind character */}
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-cyan-500/15 blur-[60px] animate-pulse pointer-events-none" />
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-purple-500/15 blur-[80px] animate-pulse pointer-events-none" />
            
            {/* Ambient rotating HUD element */}
            <div className="absolute w-[85%] aspect-square border border-cyan-500/10 rounded-full animate-[spin_60s_linear_infinite] pointer-events-none">
              <div className="absolute inset-4 border border-dashed border-purple-500/20 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            </div>

            {/* Floating character wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -12, 0]
              }}
              transition={{
                opacity: { duration: 0.8, delay: 0.2 },
                scale: { duration: 0.8, delay: 0.2 },
                y: {
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut"
                }
              }}
              className="relative flex justify-center items-center"
            >
              <img
                src="/robot.png"
                alt="AI Cybernetic Robot Character"
                className="w-[280px] sm:w-[350px] md:w-[420px] lg:w-[450px] xl:w-[550px] h-auto object-contain filter drop-shadow-[0_10px_25px_rgba(6,182,212,0.25)] select-none pointer-events-none"
              />

              {/* Status node widgets visible only on larger devices */}
              <div className="absolute top-6 right-[5%] bg-zinc-950/85 border border-zinc-800 rounded-xl p-3 backdrop-blur-md flex items-center space-x-2 shadow-2xl pointer-events-none font-mono text-[9px] hidden sm:flex">
                <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                <div>
                  <p className="text-zinc-500 uppercase tracking-widest">AI Status</p>
                  <p className="text-zinc-300 font-bold">ACTIVE & ONLINE</p>
                </div>
              </div>
              
              <div className="absolute bottom-6 left-[5%] bg-zinc-950/85 border border-zinc-800 rounded-xl p-3 backdrop-blur-md flex items-center space-x-2 shadow-2xl pointer-events-none font-mono text-[9px] hidden sm:flex">
                <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <div>
                  <p className="text-zinc-500 uppercase tracking-widest">Latency</p>
                  <p className="text-zinc-300 font-bold">0.02ms // 60 FPS</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Left Column (Text Content) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1 flex flex-col justify-center space-y-6 text-center lg:text-left items-center lg:items-start"
          >
            {/* Status Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-zinc-900/80 border border-zinc-800 rounded-full px-4 py-1.5 w-fit backdrop-blur-md"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              <span className="text-xs font-mono tracking-wider text-cyan-400 uppercase font-semibold">OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</span>
            </motion.div>

            {/* Heading */}
            <motion.div variants={itemVariants} className="space-y-1.5 w-full">
              <p className="text-zinc-400 font-mono text-xs sm:text-sm tracking-wider uppercase">Greetings, Earthling</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight font-space text-white">
                Hello, I'm{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-indigo-400 font-extrabold relative drop-shadow-[0_0_10px_rgba(34,211,238,0.2)]">
                  Shrinivasan
                </span>
              </h1>
            </motion.div>

            {/* Typing Animation Subtext */}
            <motion.div variants={itemVariants} className="h-10 sm:h-12 flex items-center text-base sm:text-xl md:text-2xl font-mono text-zinc-300">
              <span className="mr-2 text-zinc-400">I am a</span>
              <TypingText texts={["Full Stack Developer", "Backend Developer", "MERN Stack Developer", "AI Application Builder"]} />
            </motion.div>

            {/* Description Paragraph */}
            <motion.p 
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 font-outfit leading-relaxed"
            >
              Full Stack Developer with hands-on experience building scalable web applications, backend APIs, and real-time systems using the MERN stack. Experienced in Node.js, Express.js, MongoDB, PostgreSQL, Redis, and Socket.IO, with exposure to cloud technologies and AI-powered applications.
              <br /><br />
              I enjoy solving real-world engineering challenges, optimizing backend performance, and building systems that deliver reliable user experiences. My recent work includes logistics platforms, real-time driver tracking systems, workflow automation, and cloud-based applications.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.02, boxShadow: "0 0 15px rgba(6, 182, 212, 0.35)" }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="w-full sm:w-auto px-6 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-space rounded-xl transition-colors duration-200 shadow-md shadow-cyan-500/10 flex items-center justify-center space-x-2 text-sm sm:text-base group"
              >
                <span>View Projects</span>
                <FiArrowUpRight className="text-lg transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02, borderColor: "rgba(168, 85, 247, 0.5)", backgroundColor: "rgba(168, 85, 247, 0.05)", boxShadow: "0 0 15px rgba(168, 85, 247, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                href="/Shrinivasan_FullStack_Resume.pdf"
                download="Shrinivasan_FullStack_Resume.pdf"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-transparent border border-zinc-700 hover:border-purple-500 text-zinc-200 font-bold font-space rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                <FiDownload className="text-lg text-purple-400" />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>

            {/* Centered/Left Aligned Social Icons */}
            <motion.div 
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start space-x-4 pt-6 border-t border-zinc-900/80 w-full lg:w-fit"
            >
              <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase">Connect:</span>
              
              <motion.a
                whileHover={{ y: -3, color: "#22d3ee" }}
                href="https://github.com/SSshrinivasan"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-zinc-400 hover:text-cyan-400 bg-zinc-900/60 border border-zinc-800 rounded-lg hover:border-cyan-400/30 transition-colors duration-300"
                aria-label="GitHub Profile"
              >
                <FaGithub className="text-lg" />
              </motion.a>

              <motion.a
                whileHover={{ y: -3, color: "#a855f7" }}
                href="https://linkedin.com/in/shrinivasan-ss"
                target="_blank"
                rel="noreferrer"
                className="p-2 text-zinc-400 hover:text-purple-400 bg-zinc-900/60 border border-zinc-800 rounded-lg hover:border-purple-400/30 transition-colors duration-300"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn className="text-lg" />
              </motion.a>

              <motion.a
                whileHover={{ y: -3, color: "#ec4899" }}
                href="mailto:shrinivasan564@gmail.com"
                className="p-2 text-zinc-400 hover:text-pink-400 bg-zinc-900/60 border border-zinc-800 rounded-lg hover:border-pink-400/30 transition-colors duration-300"
                aria-label="Email Shrinivasan"
              >
                <FaEnvelope className="text-lg" />
              </motion.a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
