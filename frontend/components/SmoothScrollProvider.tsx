// "use client";

// import { useEffect, useRef } from "react";
// import Lenis from "lenis";

// type Props = { children: React.ReactNode };

// export function SmoothScrollProvider({ children }: Props) {
//   const lenisRef = useRef<Lenis | null>(null);
//   const reqIdRef = useRef<number>(0);

//   useEffect(() => {
//     // 1. Initialize Lenis and bind it explicitly to the window
//     const lenis = new Lenis({
//       lerp: 0.1,
//       duration: 1.2,
//       smoothWheel: true,
//       syncTouch: false,
//       touchMultiplier: 1.1,
//       wrapper: window, // Ensures fixed elements aren't broken by a transforming parent
//       content: document.documentElement,
//     });

//     lenisRef.current = lenis;

//     // 2. Setup the requestAnimationFrame loop safely
//     const raf = (time: number) => {
//       lenis.raf(time);
//       reqIdRef.current = requestAnimationFrame(raf);
//     };

//     reqIdRef.current = requestAnimationFrame(raf);

//     // 3. Strict cleanup to prevent memory leaks in React 18 Strict Mode
//     return () => {
//       cancelAnimationFrame(reqIdRef.current);
//       lenis.destroy();
//       lenisRef.current = null;
//     };
//   }, []);

//   return <>{children}</>;
// }