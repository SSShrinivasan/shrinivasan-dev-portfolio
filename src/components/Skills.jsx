import { motion } from "framer-motion";
import { FiLayout, FiDatabase, FiCloud, FiActivity, FiServer } from "react-icons/fi";

export default function Skills({ skills }) {
  // Map icons to categories dynamically
  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case "frontend":
        return <FiLayout className="text-cyan-400" />;
      case "backend":
        return <FiServer className="text-purple-400" />;
      case "databases":
        return <FiDatabase className="text-pink-400" />;
      case "cloud & tools":
        return <FiCloud className="text-indigo-400" />;
      default:
        return <FiActivity className="text-cyan-400" />;
    }
  };

  const panelVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 18 }
    }
  };

  return (
    <section className="relative w-full py-24 bg-[#050508]/90 border-t border-zinc-900/60 overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Glow Effect */}
      <div className="absolute bottom-0 left-[20%] w-[45%] h-[45%] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.3em] font-semibold">02 // STACK</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-space text-white tracking-tight">
            Technical Arsenal
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto md:mx-0 rounded" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills && skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={panelVariants}
              whileHover={{ y: -6, borderColor: "rgba(168, 85, 247, 0.4)", boxShadow: "0 0 25px rgba(168, 85, 247, 0.12)" }}
              className="skill-category-card bg-zinc-950/70 border border-zinc-800 p-6 rounded-2xl backdrop-blur-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Category Header */}
              <div>
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-zinc-900/60">
                  <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-lg">
                    {getCategoryIcon(skillGroup.category)}
                  </div>
                  <h3 className="text-zinc-200 font-space font-bold tracking-wide text-lg">
                    {skillGroup.category}
                  </h3>
                </div>

                {/* Skill Items */}
                <div className="flex flex-wrap gap-2.5">
                  {skillGroup.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-2 text-sm font-outfit rounded-xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all duration-200 select-none cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Hex/Status Indicator */}
              <div className="mt-6 pt-4 border-t border-zinc-900/40 flex items-center justify-between font-mono text-[9px] text-zinc-600 uppercase tracking-widest">
                <span>MODULE // SK_{String(idx + 1).padStart(2, "0")}</span>
                <span className="text-cyan-500/60 font-bold">READY</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
