---
name: component-discovery
description: Search Cryogen's machine-readable component registry and approved external registries before implementing any new UI or visualization component.
---

# Component Discovery

## Mandatory Pre-Implementation Check
1. Run `pnpm registry:query <keyword>` (or read `src/registry/components.json`) to check existing UI, editorial, and visualization components.
2. For standard UI controls (Button, Slider, Tabs, Dialog), check `src/components/ui/` first, then `shadcn` MCP / Base UI (`@base-ui/react`).
3. Reuse `<Demo>`, `<Slider>`, `<Stepper>`, `<Timeline>`, `<Comparison>`, `<StateIndicator>`, `<CodeWalkthrough>`, and `<LinearTransformLab>` before creating bespoke wrappers.

## Registration
If a genuinely new reusable component is created, document its props/metadata and run `pnpm registry:generate` so `src/registry/components.json` stays current.
