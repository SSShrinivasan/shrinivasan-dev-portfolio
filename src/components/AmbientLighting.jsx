export default function AmbientLighting() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Top Left Cyan Glow (Hero & About boundary) */}
      <div 
        className="absolute top-[2%] left-[-15%] sm:left-[-10%] w-[750px] sm:w-[1000px] h-[750px] sm:h-[1000px] rounded-full opacity-[0.32] blur-[220px] sm:blur-[320px]"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(6,182,212,0.06) 55%, transparent 100%)",
        }}
      />

      {/* Upper Right Purple Glow (About & Skills boundary) */}
      <div 
        className="absolute top-[20%] right-[-15%] sm:right-[-10%] w-[750px] sm:w-[1000px] h-[750px] sm:h-[1000px] rounded-full opacity-[0.30] blur-[220px] sm:blur-[320px]"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(168,85,247,0.06) 55%, transparent 100%)",
        }}
      />

      {/* Mid Left Cyan Glow (Skills & Projects boundary) */}
      <div 
        className="absolute top-[45%] left-[-20%] sm:left-[-12%] w-[800px] sm:w-[1000px] h-[800px] sm:h-[1000px] rounded-full opacity-[0.28] blur-[250px] sm:blur-[320px]"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.28) 0%, rgba(6,182,212,0.05) 55%, transparent 100%)",
        }}
      />

      {/* Mid-Lower Right Purple Glow (Projects & Experience boundary) */}
      <div 
        className="absolute top-[68%] right-[-18%] sm:right-[-10%] w-[800px] sm:w-[1000px] h-[800px] sm:h-[1000px] rounded-full opacity-[0.32] blur-[220px] sm:blur-[320px]"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(168,85,247,0.06) 55%, transparent 100%)",
        }}
      />

      {/* Bottom Left Cyan Glow (Experience & Contact boundary) */}
      <div 
        className="absolute bottom-[2%] left-[-15%] sm:left-[-10%] w-[750px] sm:w-[1000px] h-[750px] sm:h-[1000px] rounded-full opacity-[0.30] blur-[220px] sm:blur-[320px]"
        style={{
          background: "radial-gradient(circle, rgba(6,182,212,0.28) 0%, rgba(6,182,212,0.05) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}
