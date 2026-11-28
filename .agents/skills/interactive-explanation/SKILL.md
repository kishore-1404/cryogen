---
name: interactive-explanation
description: Design guided walkthroughs, direct manipulation widgets, parameterized experiments, and progressive disclosure controls using Cryogen's Demo shell.
---

# Interactive Explanation

## Rules
1. **Use `<Demo>`:** Wrap interactive explanations in `src/components/viz/Demo.tsx` for consistent captioning, legends, reset controls, and accessible fallbacks.
2. **Minimal Controls:** Expose only 1–3 high-leverage parameters. Avoid dashboard bloat.
3. **Keyboard Parity:** Every clickable or draggable control must work via keyboard (`Tab`, `Arrow` keys, `Enter`/`Space`).
4. **Progressive Disclosure:** Start at a clear, minimal default state; let readers step through complexity or trigger failure modes explicitly.
5. **Textual Alternative:** Provide a concise `aria-live="polite"` status summary or fallback description so screen-reader and no-JS users understand the figure.
