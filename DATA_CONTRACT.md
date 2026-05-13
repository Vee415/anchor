# Data Contract

This document defines which files belong to the **system** (auto-updatable) and which belong to the **user** (never touched by updates).

## User Layer (NEVER auto-updated)

These files contain your personal data, customizations, and learning history. Updates will NEVER modify them.

| File | Purpose |
|------|---------|
| `config/profile.yml` | Your identity and project path |
| `modes/_profile.md` | Your learning style, priorities, scaffolding preferences |
| `data/curriculum.md` | Your ordered topic list |
| `data/knowledge-map.md` | Your longitudinal understanding tiers |
| `data/sessions/*` | Your session history (append-only) |

User-provided files (in your project's `anchor/` folder):

| File | Purpose |
|------|---------|
| `{project}/anchor/project.md` | Your project spec |
| `{project}/anchor/skills.md` | Your skills self-assessment |

## System Layer (safe to auto-update)

These files contain system logic, scripts, templates, and instructions that improve with each release.

| File | Purpose |
|------|---------|
| `modes/_shared.md` | System context, global rules, tools |
| `modes/onboard.md` | Onboarding flow instructions |
| `modes/socratic.md` | Socratic questioning instructions |
| `modes/agora.md` | Interleaved Socratic + scaffolding instructions |
| `modes/forge.md` | Scaffold code instructions |
| `modes/planner.md` | Gap analysis instructions |
| `modes/reviewer.md` | Session summary instructions |
| `modes/revisit.md` | Revisit weak areas instructions |
| `CLAUDE.md` | Agent instructions (Claude Code) |
| `AGENTS.md` | Canonical agent instructions |
| `.claude/skills/anchor/SKILL.md` | Skill definition |
| `*.mjs` | Utility scripts |
| `templates/*` | Base templates |
| `DATA_CONTRACT.md` | This file |
| `VERSION` | Current version number |

## The Rule

**If a file is in the User Layer, no update process may read, modify, or delete it.**

**If a file is in the System Layer, it can be safely replaced with the latest version from the upstream repo.**