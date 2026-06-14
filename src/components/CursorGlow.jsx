import { useEffect, useRef, useState } from "react";

export default function CursorGlow() {
  const glowRef = useRef(null);
  
  // Track target and current position coordinates
  const mousePos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  
  // Hover & click states
  const isMouseDown = useRef(false);
  const isHoveringCard = useRef(false);
  const isHoveringButton = useRef(false);
  
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect mobile touch or coarse pointer devices
    const isMobile = 
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
      (window.matchMedia("(pointer: coarse)").matches) ||
      (navigator.maxTouchPoints > 0);
      
    if (isMobile) {
      setIsTouchDevice(true);
      return;
    }

    // Set initial position to center of screen
    mousePos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    currentPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
    };

    const handleMouseDown = () => {
      isMouseDown.current = true;
    };

    const handleMouseUp = () => {
      isMouseDown.current = false;
    };

    const handleMouseOver = (e) => {
      if (!e.target) return;
      
      const target = e.target;
      // Class checks for cards or articles
      const article = target.closest('article') || target.closest('.group') || target.closest('.project-card') || target.closest('.skill-category-card');
      // Class checks for buttons or active anchors
      const button = target.closest('button') || target.closest('a') || target.closest('.cursor-pointer') || target.closest('.interactive-btn');
      
      isHoveringCard.current = !!article;
      isHoveringButton.current = !!button;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    let animationFrameId;
    
    // Smooth lerp speed tracking coefficient
    const speed = 0.08;

    const updateGlow = () => {
      const dx = mousePos.current.x - currentPos.current.x;
      const dy = mousePos.current.y - currentPos.current.y;
      
      currentPos.current.x += dx * speed;
      currentPos.current.y += dy * speed;
      
      if (glowRef.current) {
        let scale = 1;
        let opacity = 0.28;
        
        if (isMouseDown.current) {
          scale = 1.35;
          opacity = 0.35;
        } else if (isHoveringButton.current) {
          scale = 1.25;
          opacity = 0.32;
        } else if (isHoveringCard.current) {
          scale = 1.15;
          opacity = 0.30;
        }
        
        // Translate centered on coordinates
        glowRef.current.style.transform = `translate3d(${currentPos.current.x - 450}px, ${currentPos.current.y - 450}px, 0) scale(${scale})`;
        glowRef.current.style.opacity = opacity;
      }
      
      animationFrameId = requestAnimationFrame(updateGlow);
    };

    updateGlow();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (isTouchDevice) {
    // Static ambient glow overlay for mobile touch devices
    return (
      <div 
        className="fixed top-[-15%] right-[-15%] w-[600px] h-[600px] rounded-full pointer-events-none z-[1] opacity-[0.12] blur-[120px] select-none"
        style={{
          background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(6,182,212,0.12) 60%, transparent 100%)",
        }}
      />
    );
  }

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[900px] h-[900px] rounded-full pointer-events-none z-[1] will-change-transform select-none blur-[220px]"
      style={{
        background: "radial-gradient(circle, rgba(255,255,255,0.6) 0%, rgba(168,85,247,0.45) 20%, rgba(6,182,212,0.22) 55%, transparent 75%)",
        opacity: 0.28,
        mixBlendMode: "screen",
        transform: "translate3d(-1000px, -1000px, 0) scale(1)",
        transition: "opacity 0.3s ease",
      }}
    />
  );
}
