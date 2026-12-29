import type { HTMLAttributes } from "react";

interface MathMLElementAttributes extends HTMLAttributes<Element> {
  display?: "block" | "inline";
  mathvariant?: string;
  stretchy?: "true" | "false";
  width?: string;
  lspace?: string;
  rspace?: string;
  accent?: "true" | "false";
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      math: MathMLElementAttributes;
      mrow: MathMLElementAttributes;
      mfrac: MathMLElementAttributes;
      mi: MathMLElementAttributes;
      mo: MathMLElementAttributes;
      mn: MathMLElementAttributes;
      mtext: MathMLElementAttributes;
      msub: MathMLElementAttributes;
      mover: MathMLElementAttributes;
      mspace: MathMLElementAttributes;
    }
  }
}
