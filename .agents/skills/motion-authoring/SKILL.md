---
name: motion-authoring
description: Author purposeful, GPU-composited Motion animations with state continuity, reduced-motion support, and zero layout-thrashing.
---

# Motion Authoring

## Rules
1. **Purposeful Only:** Animate only to show object identity (`layoutId`), state transitions (`AnimatePresence`), or physical cause-and-effect.
2. **Compositor Properties:** Prefer `transform` (`x`, `y`, `scale`, `rotate`) and `opacity` over layout-triggering properties (`width`, `height`, `top`, `left`).
3. **Reduced Motion:** Wrap interactive demos in `<MotionConfig reducedMotion="user">` or use `useReducedMotion()` from `motion/react` via `src/lib/motion.ts`.
4. **Never Gate Correctness:** Simulation state must advance immediately even when animations are skipped.
