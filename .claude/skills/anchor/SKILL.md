---
name: anchor
description: Learn-before-you-build agent -- plan implementation, confront concept gaps, scaffold code, track understanding
user_invocable: true
args: mode
argument-hint: "[plan | agora | socratic | forge | review | revisit | onboard]"
---

# anchor -- Router

## Onboarding Check (ALWAYS FIRST)

Before routing, silently check:
1. Does `config/profile.yml` exist (not profile.example.yml)?
2. Does `modes/_profile.md` exist (not _profile.template.md)?
3. Does `data/curriculum.md` exist?
4. Does `data/knowledge-map.md` exist?

If ANY are missing → route to `onboard` mode regardless of user input.

If `modes/_profile.md` is missing, copy from `modes/_profile.template.md` silently before routing.

## Mode Routing

Determine the mode from `{{mode}}`:

| Input | Mode |
|-------|------|
| (empty / no args) | `discovery` -- Show command menu |
| Component description ("I want to build X", "let's implement X") | `planner` |
| `plan` | `planner` |
| `agora` | `agora` -- Interleaved Socratic + scaffolding per component |
| `socratic` | `socratic` -- Socratic questions only, no scaffolding |
| `forge` | `forge` -- Scaffold code directly, skip Socratic gate |
| `review` | `reviewer` |
| `revisit` | `revisit` |
| `onboard` | `onboard` |
| "what should I learn" / "what's next" / "gap analysis" | `planner` |
| "what do I struggle with" / "weak areas" | `revisit` |
| "session summary" / "how did I do" | `reviewer` |

**Auto-pipeline detection:** If `{{mode}}` is not a known sub-command AND contains a component description (keywords: "implement", "build", "scaffold", "create", "add a", component names from project.md), route to `planner` mode. The implementation plan comes first -- Socratic questions are derived from the plan's concept gaps.

If `{{mode}}` is not a sub-command AND doesn't look like a component description, show discovery.

---

## Discovery Mode (no arguments)

Show this menu:

```
anchor -- Learn-Before-You-Build

Available commands:
  /anchor {component}  → PLAN: implementation plan → concept gaps → choose your mode
  /anchor plan         → Create or update implementation plan + identify concept gaps
  /anchor agora        → Interleaved: confront concepts, then scaffold, per component
  /anchor socratic     → Confront concepts only (no scaffolding)
  /anchor forge        → Scaffold code directly (skip Socratic gate)
  /anchor review       → End-of-session summary + weak areas
  /anchor revisit      → Revisit previously weak areas
  /anchor onboard      → First-session setup

After plan acceptance, you choose:
  /anchor agora        → Socratic questions + scaffold per component (learn as you build)
  /anchor socratic     → All questions first, then all scaffolding (think first, build later)
  /anchor forge        → Skip questions, scaffold everything (build now, revisit gaps later)
```

---

## Flow: Plan First, Then Choose Your Mode

The flow is:

1. **Planner mode**: Read project.md + skills.md → produce an implementation plan → identify concept gaps → present to user
2. **User accepts/modifies plan**: The plan is locked in
3. **User chooses mode**: agora, socratic, or forge — do NOT default to any mode
4. **Reviewer mode**: Session summary

This means `/anchor {component}` triggers the full pipeline: plan → accept → agora (interleaved Socratic + scaffold per component).

The Socratic questions are **derived from the implementation plan**, not from abstract concept lists. This ensures every question is grounded in what the user is about to build.

When available, `background.md` is used to ground Socratic questions in the user's existing knowledge (e.g., "You've used X in Python. How does that compare to Y in C++?").

---

## Context Loading by Mode

### Modes that require `_shared.md` + their mode file:
Read `modes/_shared.md` + `modes/{mode}.md`

Applies to: `agora`, `socratic`, `forge`, `planner`, `reviewer`, `revisit`

### Standalone mode (only its mode file):
Read `modes/{mode}.md`

Applies to: `onboard`

### Mode delegation to subagent:
For `planner` when the user provides a complex component spec (3+ components or a full project description): launch as Agent with the content of `_shared.md` + `modes/planner.md` injected into the subagent prompt. This preserves the main context window.

```
Agent(
  subagent_type="general-purpose",
  prompt="[content of modes/_shared.md]\n\n[content of modes/planner.md]\n\n[invocation-specific data]",
  description="anchor planner"
)
```

Execute the instructions from the loaded mode file.