"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { useIsAtTop } from "@/hooks/use-is-at-top";

export function Scroller() {
  const isAtTop = useIsAtTop();
  const reduceMotion = useReducedMotion();
  const Icon = isAtTop ? ArrowDown : ArrowUp;

  const handleClick = () => {
    window.scrollTo({
      top: isAtTop ? document.documentElement.scrollHeight : 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <Button
      variant="gradient"
      onClick={handleClick}
      className="fixed right-5 bottom-5 z-50 size-12 rounded-full shadow-lg"
      aria-label={isAtTop ? "Scroll to bottom" : "Scroll to top"}
    >
      <Icon className="size-6" aria-hidden="true" />
    </Button>
  );
}
