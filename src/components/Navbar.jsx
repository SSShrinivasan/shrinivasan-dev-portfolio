import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar({ scrollToSection, refs }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "About", ref: refs.about },
    { label: "Skills", ref: refs.skills },
    { label: "Projects", ref: refs.projects },
    { label: "Experience", ref: refs.experience },
    { label: "Contact", ref: refs.contact },
  ];

  const handleNavClick = (sectionRef) => {
    scrollToSection(sectionRef);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#050508]/75 backdrop-blur-md border-b border-zinc-900/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-lg sm:text-xl font-black font-space tracking-tight text-white flex items-center space-x-1"
          >
            <span className="text-cyan-400 font-mono font-bold">&lt;</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-indigo-400">
              SHRINIVASAN
            </span>
            <span className="text-cyan-400 font-mono font-bold">/&gt;</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.ref)}
                className="text-sm font-space font-medium text-zinc-400 hover:text-cyan-400 transition-colors duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(refs.contact)}
              className="px-4 py-2 border border-cyan-500/30 text-cyan-400 hover:text-white hover:bg-cyan-500/10 text-xs font-mono tracking-wider uppercase rounded-xl transition-all duration-200 cursor-pointer"
            >
              Connect
            </button>
          </nav>

          {/* Mobile Hamburguer Toggle Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#050508] border-b border-zinc-900 px-4 py-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.ref)}
                className="text-left font-space text-base font-semibold text-zinc-300 hover:text-cyan-400 py-1 transition-colors duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(refs.contact)}
              className="w-full text-center py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-space rounded-xl transition-colors duration-200 cursor-pointer"
            >
              Connect
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
