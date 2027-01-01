"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const CursorUi = () => {
  // 1. Use a React ref instead of document.getElementById
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // 2. Type the event as standard MouseEvent
    const move = (e: MouseEvent) => {
      gsap.to(cursor, {
        // 3. Removed scrollX/Y because we are switching to 'fixed' positioning
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.1,
        ease: "power2.out",
      });
    };

    const hoverIn = () =>
      gsap.to(cursor, { scale: 6, mixBlendMode: "difference", duration: 0.3 });
    
    const hoverOut = () =>
      gsap.to(cursor, { scale: 0.5, mixBlendMode: "normal", duration: 0.3 });

    // 4. Use Event Delegation for hover effects
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // .closest() ensures it works even if you hover over a <span> inside an <h1>
      if (target.closest("h1, h2, h3 ")) hoverIn();
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("h1, h2, h3")) hoverOut();
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      // 5. Clean up GSAP animations to prevent memory leaks on unmount
      gsap.killTweensOf(cursor);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      // 6. Changed 'absolute' to 'fixed' and bumped z-index
      className="fixed hidden md:block top-0 left-0 w-5 h-5 bg-white rounded-full z-[9999] pointer-events-none"
    ></div>
  );
};

export default CursorUi;