"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

const STAGGER_SECONDS = 0.06;

interface RevealProps {
  readonly children: ReactNode;
  readonly index?: number;
  readonly className?: string;
}

export function Reveal({ children, index = 0, className }: RevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
        delay: index * STAGGER_SECONDS,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
