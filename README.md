# Anchor

Socratic learn-before-you-build agent for [Claude Code](https://claude.ai/code).

Anchor doesn't just scaffold code — it confronts you with the concepts you need to understand *before* you build, tracks your understanding over time, and targets your weak areas.

## How It Works

```
/anchor plan     →  Plan what to build, find your concept gaps
/anchor agora    →  Per component: confront gaps, then scaffold (learn as you build)
/anchor socratic →  Confront all gaps first, scaffold later (think first, build later)
/anchor forge    →  Skip questions, scaffold everything (build now, revisit later)
/anchor review   →  Session summary + weak areas
/anchor revisit  →  Revisit concepts you struggled with
/anchor onboard  →  First-time setup
```

After plan acceptance, you choose the mode — no defaults.

## Understanding Tiers

Every concept is tracked across four tiers:

| Tier | Label | Meaning |
|------|-------|---------|
| 4 | Strong | Demonstrated understanding unprompted |
| 3 | Familiar | Correct but with hesitation or gaps |
| 2 | Exposed | Said "I don't know" — explanation given |
| 1 | Untouched | Not yet encountered |

"I don't know" is always valid. The gate always opens.

## Quick Start

1. Open your project in Claude Code
2. Run `/anchor onboard`
3. Set up your project spec (`anchor/project.md`) and skills (`anchor/skills.md`)
4. Run `/anchor plan` to create your implementation plan
5. Choose your mode: `agora`, `socratic`, or `forge`

## Project Structure

```
your-project/
  anchor/
    project.md      # What you're building
    skills.md       # Your honest self-assessment
    background.md   # Past projects, transferable knowledge (optional)
```

```
anchor/                          # This repo
  modes/
    agora.md       # Interleaved Socratic + scaffolding
    socratic.md   # Socratic questions only
    forge.md       # Scaffold code only
    planner.md     # Implementation planning
    reviewer.md    # Session summaries
    revisit.md     # Revisit weak areas
    onboard.md    # First-time setup
    _shared.md     # Global rules and tiers
    _profile.md   # Your customizations (never auto-updated)
  data/
    curriculum.md       # Implementation plan + concept gaps
    knowledge-map.md    # Understanding tiers per concept
    sessions/           # Per-session logs (append-only)
  config/
    profile.yml         # Your identity + project path
```

## Design Principles

- **Plan first, then learn.** The implementation plan drives which concepts get questioned.
- **The gate always opens.** "I don't know" is recorded, not punished.
- **Questions are grounded in your project.** Not textbook trivia — every question references a component you're about to build.
- **Learn as you build.** `agora` mode confronts a concept then immediately scaffolds the code that uses it, while it's still fresh.
- **Longitudinal tracking.** Your understanding tier for each concept persists across sessions.

## Data Contract

- **User layer** (never auto-updated): `config/profile.yml`, `modes/_profile.md`, `data/*`
- **System layer** (safe to update): `modes/_shared.md`, mode files, `*.mjs`, templates

See [`DATA_CONTRACT.md`](DATA_CONTRACT.md) for the full list.

## Inspired By

[Career-Ops](https://github.com/santifer/career-ops) by Santiago Ferrer — reimagining the coding agent as an accountability layer.

## License

MIT