import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation({ onComplete }) {
  const [index, setIndex] = useState(0);

  const greetings = useMemo(() => [
    "Hello",
    "Hola",
    "Bonjour",
    "Ciao",
    "Namaste",
    "Hallo",
    "Salaam",
    "Merhaba",
    "Hej"
  ], []);

  useEffect(() => {
    if (index >= greetings.length) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 500);

    return () => clearTimeout(timer);
  }, [index, greetings.length, onComplete]);

  if (index >= greetings.length) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_75%)] pointer-events-none" />

      {/* Decorative metadata text to enhance sci-fi / premium feel */}
      <div className="absolute top-8 left-8 font-mono text-[10px] text-zinc-700 tracking-widest uppercase select-none hidden md:block">
        PORTFOLIO SYSTEM // BOOT_SEQUENCE v4.0.0
      </div>
      <div className="absolute bottom-8 right-8 font-mono text-[10px] text-zinc-700 tracking-widest uppercase select-none hidden md:block">
        INDEX_00{index} // SHRINIVASAN_DEV
      </div>

      <div className="relative z-10 text-center px-4">
        {/* Tiny glow status */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          className="text-xs uppercase tracking-[0.4em] font-mono text-cyan-400 mb-6"
        >
          System Initializing
        </motion.p>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(8px)" }}
            transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tight text-white font-space relative"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-400">
              {greetings[index]}
            </span>
            {/* Ambient glow behind each greeting */}
            <div className="absolute -inset-6 bg-purple-500/10 blur-2xl opacity-40 -z-10 rounded-full" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Loading bar */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-zinc-950">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${((index + 1) / greetings.length) * 100}%` }}
          transition={{ duration: 0.5, ease: "linear" }}
          className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-indigo-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]"
        />
      </div>
    </motion.div>
  );
}
