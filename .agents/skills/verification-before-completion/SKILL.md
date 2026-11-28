---
name: verification-before-completion
description: Require fresh, post-edit execution of Cryogen's verification harness and browser QA before declaring any task complete.
---

# Verification Before Completion

Never claim success from file creation or memory. After your final edit:
1. Run `pnpm verify` (or `pnpm verify:quick` for pure non-UI changes, plus `pnpm verify:visual` for UI/article changes).
2. Confirm exit code 0 with zero skipped or weakened assertions.
3. Report only directly observed file paths, symbol names, and command outputs.
