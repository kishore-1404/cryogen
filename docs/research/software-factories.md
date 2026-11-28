# Software Factories & Harness Engineering Research

- **Verification Date:** 2026-11-28
- **Scope:** Primary sources on agentic software factories, harness engineering, context engineering, and specification-driven development.

## Primary Sources Studied

1. **OpenAI — "Harness Engineering: Leveraging Codex in an Agent-First World"** (`https://openai.com/index/harness-engineering/`)
   - *Key Pattern:* Shift engineering effort from manual code writing to designing environments, specifying intent, and building mechanical feedback loops. Concise root `AGENTS.md` acting as a structural map rather than a monolithic prompt. Back architectural rules with linters, structural checks, and CI.
2. **StrongDM — Software Factory, Principles, Techniques** (`https://factory.strongdm.ai/`, `/principles`, `/techniques`)
   - *Key Pattern:* Non-interactive development driven by behavioral specifications and end-to-end scenarios. Holdout/independent evaluation scenarios prevent agents from reward-hacking in-repo unit tests.
3. **Anthropic — "Effective Harnesses for Long-Running Agents" & "Harness Design for Long-Running Apps"** (`https://www.anthropic.com/research/effective-harnesses-for-long-running-agents`, `/harness-design-long-running-apps`)
   - *Key Pattern:* Multi-session continuity via explicit durable artifacts (clean Git history, structured execution plans/JSON state, progress logs). Separate initializer/planning from incremental execution and independent verification.
4. **OpenAI — Symphony** (`https://openai.com/index/open-source-codex-orchestration-symphony/`)
   - *Key Pattern:* Declarative orchestration of isolated agent runs against repository state.
5. **GitHub Spec-Kit** (`https://github.com/github/spec-kit`)
   - *Key Pattern:* Spec-Driven Development (SDD) lifecycle: `constitution -> spec -> plan -> tasks`. Separates *what* (observable outcomes) from *how* (implementation).
6. **Agent Skills Standard** (`https://agentskills.io/`)
   - *Key Pattern:* Portable `SKILL.md` directories with YAML frontmatter (`name`, `description`) and progressive disclosure (`scripts/`, `references/`), loading full instructions on demand to preserve context windows.
7. **Obra Superpowers** (`https://github.com/obra/superpowers`)
   - *Key Pattern:* Behavioral discipline skills (TDD, systematic debugging, verification-before-completion, brainstorming, plan execution) that prevent agents from jumping into unverified code.

## Adoption Decisions for an Independent Engineer

| Practice | Decision | Rationale |
| --- | --- | --- |
| Concise `AGENTS.md` + progressive disclosure (`docs/`) | **Adopt** | Maximizes context efficiency and keeps token budgets low. |
| Persistent `CONSTITUTION.md` + `docs/adr/` | **Adopt** | Prevents architectural drift across isolated agent sessions. |
| `agentskills.io` `SKILL.md` ecosystem | **Adopt** | Portable, standard, low-overhead capability discovery. |
| Behavioral specs (`specs/`) + independent Playwright E2E/visual QA | **Adopt** | Prevents "file-generation-as-success" and test weakening. |
| Mechanical verification scripts (`check-docs`, `generate-registry`, `visual-qa`) | **Adopt** | Deterministic local checks are fast and free of LLM token cost. |
| Enterprise Digital Twin Universes / multi-thousand-dollar daily token swarms | **Reject** | Disproportionate infrastructure & token cost for an independent static-first publication. |
| Permanent background orchestration daemon | **Reject** | Git, local scripts, and persistent markdown/JSON records suffice without ops overhead. |
