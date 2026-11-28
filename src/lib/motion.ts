import type { Transition } from "motion/react";

/** Standard Cryogen spring for layout & state continuity. */
export const CRYOGEN_SPRING: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.9,
};

/** Snappy transition for subtle interactive controls. */
export const CRYOGEN_SNAP: Transition = {
  duration: 0.18,
  ease: [0.22, 1, 0.36, 1],
};
