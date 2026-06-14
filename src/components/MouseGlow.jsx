import { useEffect, useRef, useState } from "react";

export default function MouseGlow() {
  const glowRef = useRef(null);
  
  // Target position and current lerped position
  const mousePos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  
  // Track button states & card hover
  const isMouseDown = useRef(false);
  const isHoveringCard = useRef(false);
  
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    // Disable on low-performance or touch devices for better execution metrics
    const isMobile = 
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
      (window.matchMedia("(pointer: coarse)").matches) ||
      (navigator.maxTouchPoints > 0);
      
    if (isMobile) {
      setIsEnabled(false);
      return;
    }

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
      // Detect card boundaries for scale-up transition
      if (e.target && (e.target.closest('article') || e.target.closest('.group') || e.target.closest('button'))) {
        isHoveringCard.current = true;
      } else {
        isHoveringCard.current = false;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    let animationFrameId;
    
    // Lerp coefficient for smooth following effect (lower values = smoother lag)
    const speed = 0.08;

    const updateGlow = () => {
      const dx = mousePos.current.x - currentPos.current.x;
      const dy = mousePos.current.y - currentPos.current.y;
      
      currentPos.current.x += dx * speed;
      currentPos.current.y += dy * speed;
      
      if (glowRef.current) {
        let scale = 1;
        let opacity = 0.22;
        
        if (isMouseDown.current) {
          scale = 1.35;
          opacity = 0.32;
        } else if (isHoveringCard.current) {
          scale = 1.15;
          opacity = 0.28;
        }
        
        // Offset by half dimensions (250px) to center on pointer
        glowRef.current.style.transform = `translate3d(${currentPos.current.x - 250}px, ${currentPos.current.y - 250}px, 0) scale(${scale})`;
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

  if (!isEnabled) return null;

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-[1] will-change-transform transition-opacity duration-300 select-none blur-[100px]"
      style={{
        background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(6,182,212,0.12) 55%, transparent 100%)",
        opacity: 0.22,
        transform: "translate3d(-1000px, -1000px, 0) scale(1)",
      }}
    />
  );
}
