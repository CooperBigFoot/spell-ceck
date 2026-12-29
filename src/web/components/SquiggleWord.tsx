import type { ReactNode } from "react";

interface SquiggleWordProps {
  children: ReactNode;
  className?: string;
}

export function SquiggleWord({ children, className }: SquiggleWordProps) {
  return (
    <span className={className ? `squiggle-word ${className}` : "squiggle-word"}>
      {children}
    </span>
  );
}
