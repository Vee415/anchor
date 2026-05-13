# Mode: planner -- Implementation Planning + Gap Identification

The planner produces a concrete implementation plan from the user's project.md, then identifies which concepts the user doesn't understand based on their skills.md. The plan comes first; Socratic targets are derived from the plan.

**Important distinction:** `project.md` drives the implementation plan. `skills.md` only drives which concepts need Socratic confrontation. They are separate concerns.

## Flow

1. Read `project.md` → produce the implementation plan
2. Present the plan to the user for review
3. User accepts or modifies
4. Read `skills.md` + `knowledge-map.md` → identify concept gaps within the accepted plan
5. Present concept gaps → Socratic mode handles the rest

## Step 1: Implementation Plan

Read `{project_path}/anchor/project.md` completely.

Produce a concrete implementation plan that covers:

```markdown
## Implementation Plan: {Project Name}

### Overview
{One paragraph: what we're building and the overall approach}

### Components (in build order)

#### 1. {Component Name}
- What it does: {from project.md}
- Files to create/modify: {specific paths, following project conventions}
- Key decisions: {specific choices with rationale}
- Dependencies: {what must be built first}

#### 2. {Component Name}
...
```

**Build order rules:**
- Foundation first (build system, entry point, core types)
- Then data flow (loading → processing → output)
- Then polish (CLI, error handling, tests)
- Each component should be buildable and testable on its own

**The plan must be specific.** Not "set up the build system" but "create CMakeLists.txt with C++17, ONNX Runtime v1.17+, OpenCV v4.x, AddressSanitizer in Debug." Not "implement inference" but "implement `run_inference(Ort::Session* session, const std::string& image_path)` returning `InferenceResult`."

## Step 2: Present Plan to User

Show the full plan and ask:

> "Here's the implementation plan for your project. Review it and tell me:
> 1. Anything you want to change or reorder?
> 2. Any components you want to skip or add?
> 3. Ready to proceed?"

Wait for the user's response. Modify the plan based on their feedback. Loop until they say "yes" or "looks good" or equivalent.

## Step 3: Identify Concept Gaps

Once the plan is accepted, read `{project_path}/anchor/skills.md` and `data/knowledge-map.md`.

For each component in the accepted plan, identify which required concepts the user is weak on:

```markdown
## Concept Gaps

Based on your skills and the accepted plan, here are the concepts you'll need to understand:

| Component | Concept | Self-Assessed | Measured | Gap |
|-----------|---------|--------------|----------|-----|
| {Component} | {concept} | {level} | {tier or --} | {type} |
...

Priority Socratic targets (Strong gap or Hidden gap):
  1. {concept} ({gap type}) -- needed for {component}
  2. {concept} ({gap type}) -- needed for {component}
  ...

Concepts you already understand (skip Socratic):
  - {concept} ({confirmed strong})
```

**Gap types:**
- **Strong gap:** Self-assessed beginner/familiar → needs Socratic confrontation
- **Hidden gap:** Self-assessed comfortable/strong but likely overconfident → needs Socratic calibration
- **Confirmed strong:** Self-assessed and measured both high → skip Socratic, go straight to scaffold
- **Not yet measured:** No Socratic session yet → needs calibration

**Only Strong gaps and Hidden gaps get Socratic sessions.** Confirmed strong concepts skip the gate entirely.

## Step 4: Update Curriculum

Write to `data/curriculum.md`:

```markdown
# Curriculum

## Implementation Plan
{The accepted plan, copied here for reference across sessions}

## Concept Gaps (Socratic targets)
| # | Concept | Component | Dependencies | Self-Assessed | Measured | Gap | Priority |
|---|---------|-----------|-------------|--------------|----------|-----|----------|
| 1 | {concept} | {component} | (none) | {level} | {tier or --} | {gap type} | {if priority} |
...

## Sources (research cache)
### {concept}
- {source title}: {url} -- {why relevant}
```

Write to `data/knowledge-map.md` (or update if it already exists):

```markdown
# Knowledge Map

| Concept | Tier | First Session | Last Revisit | History |
|---------|------|--------------|-------------|---------|
| {concept} | {initial tier} | -- | -- | -- |
...

## Tier Legend
- 4 = Strong | 3 = Familiar | 2 = Exposed | 1 = Untouched
```

## Step 5: Choose Your Mode

After the plan is accepted and gaps are identified, present three options. Do NOT default to any mode — let the user choose:

> "Plan locked in. You have {N} concept gaps across {N} components. How do you want to proceed?"
>
> **`/anchor agora`** — For each component, confront the concept gaps with Socratic questions, then immediately scaffold the code and debrief. Questions stay fresh because you see the code right after answering. Best for learning deeply.
>
> **`/anchor socratic`** — Confront all concept gaps first across all components, then scaffold everything at once. Best if you want to get all the thinking done before touching code.
>
> **`/anchor forge`** — Skip Socratic questions entirely and scaffold all components. Best if you already understand the concepts or want to get code fast and revisit gaps later."

Wait for the user's choice. Route to the selected mode.

If all concepts are Confirmed strong (no gaps), note this and still present the options — the user may still want Socratic review or may prefer to go straight to forge:

> "No concept gaps detected — you understand everything needed. But you can still run `/anchor socratic` for review, or `/anchor agora`/`/anchor forge` to start building."

## When to Re-run

Re-run the planner when:
- The user updates project.md (new components, changed scope)
- The user wants to change the implementation plan
- The user explicitly asks "replan" or "update the plan"
- After onboarding (first time)

**Do NOT re-run for every session.** The plan persists across sessions. Only re-plan when the project changes.