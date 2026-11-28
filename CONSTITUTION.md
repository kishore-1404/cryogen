# Cryogen Factory Constitution

This constitution defines the highest-priority engineering, editorial, and operational principles governing Cryogen. It applies to all human contributors and coding agents.

## Core Principles

1. **Repository knowledge is the source of truth** for project-specific decisions.
2. **Human intent and approved specifications take precedence** over agent assumptions.
3. **Specifications describe observable outcomes**, not unnecessary implementation details.
4. **Prefer existing proven abstractions** over bespoke infrastructure.
5. **No speculative feature implementation.**
6. **No unnecessary complexity.**
7. **Technical correctness is non-negotiable.**
8. **Accessibility and usability are first-class requirements.**
9. **Visual explanations must teach rather than decorate.**
10. **Static content remains the default.**
11. **Interactive rendering is introduced only where useful.**
12. **Simulation logic and rendering remain independent.**
13. **All important claims require evidence.**
14. **Every material change must be verifiable.**
15. **Agents cannot declare success solely from generating files.**
16. **Recurring failures should improve the harness.**
17. **Permanent rules must remain concise, discoverable, and maintained.**
18. **Do not expose private information or credentials.**
19. **Do not weaken acceptance criteria merely to pass verification.**
20. **Avoid unnecessary dependencies, agent context, and token consumption.**

## Conflict Resolution & Exceptions

1. **Precedence order:** Human explicit instruction > `CONSTITUTION.md` > Approved behavioral specifications (`specs/`) > Architecture Decision Records (`docs/adr/`) > Domain documentation (`docs/`) > Skills (`.agents/skills/`).
2. **Architectural exceptions:** Any deviation from finalized stack decisions (Astro, MDX, React, Motion, Tailwind CSS 4, shadcn/ui + Base UI, IBM Plex, Cobalt & Paper, Cloudflare Workers static-first) requires a documented technical incompatibility in `docs/adr/` and explicit human approval.
3. **Protected policies:** Changes to `CONSTITUTION.md`, licensing (`LICENSE`, `LICENSE-CONTENT`), publication gates, or safety/security constraints require explicit human review and must never be silently modified by an agent.
