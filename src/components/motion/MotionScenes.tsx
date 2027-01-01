"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import type { RefObject } from "react";
import { createPortfolioMotion } from "@/motion/create-portfolio-motion";

gsap.registerPlugin(useGSAP);

interface MotionScenesProps {
  readonly root: RefObject<HTMLDivElement | null>;
}

export default function MotionScenes({ root }: MotionScenesProps): null {
  useGSAP(() => {
    const element = root.current;
    if (element === null) {
      throw new Error("MotionScenes could not resolve its root");
    }
    return createPortfolioMotion(element);
  }, { scope: root });
  return null;
}
