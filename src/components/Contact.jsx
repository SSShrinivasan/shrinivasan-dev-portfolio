import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiMail, FiMapPin, FiCheckCircle, FiXCircle, FiGithub, FiLinkedin } from "react-icons/fi";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | transmitting | success
  const [toast, setToast] = useState(null); // null | { type: 'success' | 'error', message: string }

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast("error", "All fields are required to initiate transmission.");
      return;
    }

    setStatus("transmitting");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      // Fallback/Demo mode if environment variables are not yet configured
      setTimeout(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        showToast(
          "success", 
          "Transmission simulated! Configure VITE_EMAILJS env variables in your dashboard for live routing."
        );
        setTimeout(() => setStatus("idle"), 2000);
      }, 1500);
      return;
    }

    // Live EmailJS payload
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email: "shrinivasan564@gmail.com",
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        showToast("success", "Transmission complete! Your message has been delivered.");
        setTimeout(() => setStatus("idle"), 2000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setStatus("idle");
        showToast("error", `Transmission failed: ${error.text || "API connection timeout."}`);
      });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="relative w-full py-24 bg-[#050508]/85 border-t border-zinc-900/60 overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16 space-y-2">
          <span className="font-mono text-xs text-purple-400 uppercase tracking-[0.3em] font-semibold">05 // LINK</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-space text-white tracking-tight">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto md:mx-0 rounded" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Contact Details */}
          <div className="lg:col-span-5 space-y-6 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 font-space">
              Initiate a Digital Connection
            </h3>
            <p className="text-zinc-400 leading-relaxed font-outfit text-base">
              Whether you are looking to build a high-performance logistics app, integrate live real-time sockets, automate data workflows, or discuss backend architecture, my inbox is open.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-center md:justify-start space-x-4">
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-cyan-400">
                  <FiMail className="text-lg" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Transmit Email</p>
                  <a href="mailto:shrinivasan564@gmail.com" className="text-zinc-300 hover:text-cyan-400 font-outfit text-sm transition-colors duration-200">
                    shrinivasan564@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-center md:justify-start space-x-4">
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-purple-400">
                  <FiMapPin className="text-lg" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Base Coordinates</p>
                  <p className="text-zinc-300 font-outfit text-sm">
                    Chennai, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="flex items-center justify-center md:justify-start space-x-3 pt-6">
              <a 
                href="https://github.com/SSshrinivasan" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-300 hover:-y-1"
                aria-label="GitHub Profile"
              >
                <FiGithub className="text-lg" />
              </a>
              <a 
                href="https://linkedin.com/in/shrinivasan-ss" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl text-zinc-400 hover:text-purple-400 hover:border-purple-500/30 transition-all duration-300 hover:-y-1"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin className="text-lg" />
              </a>
            </div>
          </div>

          {/* Right Column - Terminal Contact Form */}
          <div className="lg:col-span-7">
            <form 
              onSubmit={handleSubmit}
              className="bg-zinc-950/70 border border-zinc-800 p-6 sm:p-8 rounded-2xl backdrop-blur-md space-y-5"
            >
              {/* Form Input fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="name" className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter name"
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 transition-colors duration-200 font-outfit text-sm"
                  />
                </div>
                <div className="space-y-1.5 text-left">
                  <label htmlFor="email" className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Your Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email"
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 transition-colors duration-200 font-outfit text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="message" className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Message Payload</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Enter message details..."
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 transition-colors duration-200 font-outfit text-sm resize-none"
                />
              </div>

              {/* Action Button */}
              {status === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 flex items-center space-x-2 text-sm font-mono justify-center"
                >
                  <FiCheckCircle className="text-lg animate-bounce" />
                  <span>TRANSMISSION SUCCESSFUL. DELIVERED OVER SECURE ROUTE.</span>
                </motion.div>
              ) : (
                <motion.button
                  type="submit"
                  disabled={status === "transmitting"}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-space rounded-xl transition-colors duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base cursor-pointer shadow-lg shadow-cyan-500/10"
                >
                  {status === "transmitting" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span className="font-mono text-xs uppercase tracking-wider">Transmitting message...</span>
                    </>
                  ) : (
                    <>
                      <FiSend />
                      <span>Transmit Message</span>
                    </>
                  )}
                </motion.button>
              )}
            </form>
          </div>

        </div>
      </div>

      {/* Toast Notification Overlay */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 px-5 py-3.5 rounded-xl border backdrop-blur-md shadow-[0_0_25px_rgba(0,0,0,0.5)] font-mono text-sm max-w-sm ${
              toast.type === "success" 
                ? "bg-emerald-950/80 border-emerald-500/50 text-emerald-300 shadow-emerald-500/10" 
                : "bg-red-950/80 border-red-500/50 text-red-300 shadow-red-500/10"
            }`}
          >
            {toast.type === "success" ? (
              <FiCheckCircle className="text-xl text-emerald-400 shrink-0 animate-pulse" />
            ) : (
              <FiXCircle className="text-xl text-red-400 shrink-0 animate-pulse" />
            )}
            <div className="flex-1 text-left">
              <p className="font-bold uppercase tracking-wider text-[10px] text-zinc-400 mb-0.5">
                {toast.type === "success" ? "System Notification" : "System Alert"}
              </p>
              <p className="text-zinc-200 text-xs leading-relaxed">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
