"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function SmoothScrollProvider({ children }: Props) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1.1,
      }}
    >
      {children}
    </ReactLenis>
  );
}