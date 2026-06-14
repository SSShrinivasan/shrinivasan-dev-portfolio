import { motion } from "framer-motion";
import { FiFolder, FiExternalLink, FiCompass, FiGithub } from "react-icons/fi";

export default function Projects({ projects }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 70, damping: 14 }
    }
  };

  return (
    <section className="relative w-full py-24 bg-[#050508]/85 border-t border-zinc-900/60 overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background glow */}
      <div className="absolute top-[20%] right-[10%] w-[50%] h-[50%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <span className="font-mono text-xs text-purple-400 uppercase tracking-[0.3em] font-semibold">03 // INVENTIONS</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-space text-white tracking-tight">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto md:mx-0 rounded" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects && projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.015, boxShadow: "0 0 30px rgba(6, 182, 212, 0.12)" }}
              className="project-card bg-zinc-950/70 border border-zinc-800/80 rounded-2xl overflow-hidden flex flex-col justify-between backdrop-blur-md hover:border-cyan-500/35 transition-all duration-300 group"
            >
              {/* Project Card Image Placeholder */}
              <div className="relative w-full h-40 bg-zinc-950 border-b border-zinc-900 overflow-hidden flex items-center justify-center">
                {/* Animated tech grid background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:14px_24px] opacity-20" />
                {/* Glowing gradient rings */}
                <div className="absolute w-32 h-32 rounded-full bg-gradient-to-tr from-cyan-500/5 to-purple-500/5 blur-xl animate-[pulse_4s_ease-in-out_infinite]" />
                {/* Visual placeholder card contents */}
                <div className="z-10 flex flex-col items-center justify-center space-y-2 text-zinc-500 group-hover:text-cyan-400 transition-colors duration-300">
                  <FiFolder className="text-3xl" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em]">{project.title.split(' ')[0]} MODULE</span>
                </div>
              </div>

              {/* Project Card Header & Body */}
              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Title & Metadata */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold font-space text-zinc-100 hover:text-cyan-400 transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-purple-400 font-semibold tracking-wider uppercase">
                        {project.role}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-600 uppercase tracking-widest pt-1">
                      SYS_{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-zinc-400 font-outfit text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Highlights List */}
                <ul className="space-y-2 pt-4 border-t border-zinc-900/60">
                  {project.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start text-xs font-outfit text-zinc-500 leading-normal">
                      <FiCompass className="text-cyan-500/60 mt-0.5 mr-2 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Project Card Footer */}
              <div className="px-6 sm:px-8 py-5 bg-zinc-900/30 border-t border-zinc-900/80 flex flex-col gap-4">
                {/* Technologies used */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-zinc-900 border border-zinc-800 text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* External Links Buttons / Private status */}
                {project.isPrivate ? (
                  <div className="w-full py-2.5 text-center border border-zinc-800/40 bg-zinc-900/20 rounded-xl text-[10px] font-mono text-zinc-500 flex items-center justify-center space-x-2 select-none uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500/60 animate-pulse" />
                    <span>Company Project // Code Not Public</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <motion.a
                      whileHover={{ scale: 1.02, borderColor: "rgba(168, 85, 247, 0.4)" }}
                      whileTap={{ scale: 0.98 }}
                      href={project.githubLink || "#"}
                      className="flex-1 py-2 text-center border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 rounded-xl text-xs font-mono text-zinc-400 hover:text-white transition-all duration-200 flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <FiGithub className="text-sm" />
                      <span>Source Code</span>
                    </motion.a>
                    
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href={project.demoLink || "#"}
                      className="flex-1 py-2 text-center bg-cyan-500 hover:bg-cyan-400 rounded-xl text-xs font-space font-bold text-slate-950 transition-all duration-200 flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <FiExternalLink className="text-sm" />
                      <span>Live Demo</span>
                    </motion.a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
