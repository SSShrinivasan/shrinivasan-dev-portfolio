import { motion } from "framer-motion";

export default function SectionWrapper({ children, className = "" }) {
  const containerVariants = {
    hidden: { opacity: 0, y: 45 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 55,
        damping: 16,
        staggerChildren: 0.12,
        delayChildren: 0.08
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
