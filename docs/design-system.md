# Cryogen Design System (Cobalt & Paper)

Cryogen embodies a **Modern Scientific Editorial** aesthetic: calm, high-craft typography, restrained color semantics, and purposeful motion.

## Color Tokens

### Light Theme (Paper)
- Background: `#F3F4F8` (`--bg`)
- Surface: `#FFFFFF` (`--surface`)
- Elevated Surface: `#FAFBFE` (`--surface-elevated`)
- Foreground: `#202439` (`--fg`)
- Muted Foreground: `#5A6174` (`--fg-muted`, contrast-calibrated from `#646B7D`)
- Primary: `#385AB6` (`--primary`)
- Accent: `#A9BDF9` (`--accent`)
- Border: `#D8DEEB` (`--border`)

### Dark Theme (Cobalt Night)
- Background: `#171C2B` (`--bg`)
- Surface: `#242B3D` (`--surface`)
- Elevated Surface: `#2B3348` (`--surface-elevated`)
- Foreground: `#E3E9FA` (`--fg`)
- Muted Foreground: `#A9B1C9` (`--fg-muted`)
- Primary: `#A9BDF9` (`--primary`)
- Accent: `#6485DB` (`--accent`)
- Border: `#414D68` (`--border`)

### Visualization Semantic Tokens (Light / Dark)
- Active: `#2C4BA3` / `#8AA6F2` (`--viz-active`)
- Success: `#1F6E58` / `#58C7A9` (`--viz-success`)
- Waiting: `#8A5D0B` / `#ECC06B` (`--viz-waiting`)
- Failure: `#B3323D` / `#F0959C` (`--viz-failure`)
- Alternate: `#634CA3` / `#BBA9EC` (`--viz-alternate`)
- Inactive: `#5A6174` / `#A9B1C9` (`--viz-inactive`)

Never encode state solely with color; pair color with iconography, labels, or pattern/shape.

## Typography
- **Editorial Prose:** `IBM Plex Serif` (`--font-serif`), `1.125rem` (`18px`) base, `1.72` line-height, `65ch` measure.
- **UI & Controls:** `IBM Plex Sans` (`--font-sans`), crisp tabular numerals for readouts.
- **Code & Technical Data:** `IBM Plex Mono` (`--font-mono`), `0.9em` relative scale.

## Prohibited Patterns
- No neobrutalist hard offset shadows or thick black borders.
- No generic SaaS marketing cards or decorative gradients.
- No animation without pedagogical or state-continuity purpose.
