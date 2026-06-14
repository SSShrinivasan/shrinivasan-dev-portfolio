import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar } from "react-icons/fi";

export default function Experience({ experience }) {
  // Animation variants for timeline cards
  const getCardVariants = (isLeft) => ({
    hidden: { opacity: 0, x: isLeft ? -40 : 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 85, damping: 15 }
    }
  });

  const mobileCardVariants = {
    hidden: { opacity: 0, x: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 85, damping: 15 }
    }
  };

  return (
    <section className="relative w-full py-24 bg-[#050508]/90 border-t border-zinc-900/60 overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background radial glowing light */}
      <div className="absolute top-[30%] left-[5%] w-[45%] h-[45%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-20 space-y-2">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.3em] font-semibold">04 // HISTORY</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-space text-white tracking-tight">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto md:mx-0 rounded" />
        </div>

        {/* ALTERNATING TIMELINE - DESKTOP LAYOUT (1024px+) */}
        <div className="relative w-full max-w-5xl mx-auto hidden lg:block">
          {/* Vertical center gradient line */}
          <div className="absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-gradient-to-b from-cyan-500 via-purple-500 to-zinc-800" />
          
          {experience && experience.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={exp.id} className="grid grid-cols-2 w-full my-12 relative items-center">
                {/* Glowing Node on Timeline */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 border-4 border-zinc-950 shadow-[0_0_12px_#06b6d4] z-10 transition-all duration-300 group-hover:scale-125" />
                
                {/* Timeline Content */}
                <div className={`w-full ${isLeft ? "col-start-1 pr-16 text-right" : "col-start-2 pl-16 text-left"}`}>
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={getCardVariants(isLeft)}
                    whileHover={{ y: -6, borderColor: "rgba(168, 85, 247, 0.4)", boxShadow: "0 0 30px rgba(168,85,247,0.12)" }}
                    className="bg-zinc-950/60 border border-zinc-800/80 p-7 rounded-2xl backdrop-blur-md space-y-4 transition-all duration-300 group inline-block w-full text-left"
                  >
                    {/* Header Info */}
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg font-bold font-space text-zinc-100 flex items-center gap-2">
                          <FiBriefcase className="text-cyan-400 shrink-0 text-base" />
                          {exp.role}
                        </h3>
                        {/* Futuristic Date Badge */}
                        <span className="inline-flex items-center text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 px-3.5 py-1 rounded-full shrink-0">
                          <FiCalendar className="mr-1.5 text-cyan-400/80" />
                          {exp.date}
                        </span>
                      </div>
                      <p className="text-sm font-mono text-purple-400 font-semibold tracking-wider">
                        {exp.company}
                      </p>
                    </div>

                    {/* STAR Layout */}
                    <div className="space-y-3 font-outfit text-sm">
                      {exp.situation && (
                        <div>
                          <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-0.5">Situation</span>
                          <p className="text-zinc-300 leading-relaxed">{exp.situation}</p>
                        </div>
                      )}
                      
                      {exp.task && (
                        <div>
                          <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-0.5">Task</span>
                          <p className="text-zinc-300 leading-relaxed">{exp.task}</p>
                        </div>
                      )}

                      {exp.actions && (
                        <div>
                          <span className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-wider block mb-0.5">Actions</span>
                          <ul className="list-disc list-inside space-y-1 pl-1 marker:text-purple-400/80">
                            {exp.actions.map((act, i) => (
                              <li key={i} className="text-zinc-300 hover:text-zinc-200 transition-colors duration-200">{act}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.results && (
                        <div>
                          <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-0.5">Results</span>
                          <ul className="list-disc list-inside space-y-1 pl-1 marker:text-cyan-400/80">
                            {exp.results.map((res, i) => (
                              <li key={i} className="text-zinc-300 hover:text-cyan-300 transition-colors duration-200 font-medium">{res}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Tech Badges */}
                    {exp.tech && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.tech.map((t) => (
                          <span 
                            key={t}
                            className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-cyan-500/30 hover:text-cyan-300 transition-colors duration-200 select-none cursor-default"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET LAYOUT (<1024px) */}
        <div className="relative max-w-2xl mx-auto pl-8 sm:pl-10 border-l-2 border-zinc-800 space-y-10 lg:hidden">
          {/* Cyan glow overlay on vertical line */}
          <div className="absolute left-[-2px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-500 via-purple-500 to-zinc-800" />

          {experience && experience.map((exp) => (
            <motion.div
              key={exp.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={mobileCardVariants}
              className="relative group"
            >
              {/* Glowing Node on Timeline */}
              <div className="absolute left-[-41px] sm:left-[-49px] top-4 w-3.5 h-3.5 rounded-full bg-cyan-400 border-4 border-zinc-950 shadow-[0_0_10px_#06b6d4] z-10 transition-all duration-300 group-hover:scale-125" />

              {/* Content Card */}
              <div className="bg-zinc-950/60 border border-zinc-800/80 p-6 sm:p-8 rounded-2xl backdrop-blur-md space-y-4 group-hover:border-purple-500/40 group-hover:shadow-[0_0_35px_rgba(168,85,247,0.12)] transition-all duration-300">
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold font-space text-zinc-100 flex items-center">
                      <FiBriefcase className="text-cyan-400 mr-2 shrink-0 text-base" />
                      {exp.role}
                    </h3>
                    <p className="text-sm font-mono text-purple-400 font-semibold tracking-wider">
                      {exp.company}
                    </p>
                  </div>
                  
                  <span className="inline-flex items-center text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 px-3 py-1.5 rounded-full w-fit">
                    <FiCalendar className="mr-1.5 text-cyan-400/80" />
                    {exp.date}
                  </span>
                </div>

                {/* STAR Layout */}
                <div className="space-y-3 font-outfit text-sm">
                  {exp.situation && (
                    <div>
                      <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-0.5">Situation</span>
                      <p className="text-zinc-300 leading-relaxed">{exp.situation}</p>
                    </div>
                  )}
                  
                  {exp.task && (
                    <div>
                      <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-0.5">Task</span>
                      <p className="text-zinc-300 leading-relaxed">{exp.task}</p>
                    </div>
                  )}

                  {exp.actions && (
                    <div>
                      <span className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-wider block mb-0.5">Actions</span>
                      <ul className="list-disc list-inside space-y-1 pl-1 marker:text-purple-400/80">
                        {exp.actions.map((act, i) => (
                          <li key={i} className="text-zinc-300 hover:text-zinc-200 transition-colors duration-200">{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.results && (
                    <div>
                      <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-0.5">Results</span>
                      <ul className="list-disc list-inside space-y-1 pl-1 marker:text-cyan-400/80">
                        {exp.results.map((res, i) => (
                          <li key={i} className="text-zinc-300 hover:text-cyan-300 transition-colors duration-200 font-medium">{res}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Tech Badges */}
                {exp.tech && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.tech.map((t) => (
                      <span 
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-cyan-500/30 hover:text-cyan-300 transition-colors duration-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
