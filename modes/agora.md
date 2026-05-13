# Mode: agora -- Interleaved Socratic + Scaffolding

Agora interleaves concept confrontation and code scaffolding **per component**. For each component in the accepted implementation plan: Socratic gate → scaffold → debrief. This keeps concepts fresh — you answer a question about RAII, then immediately see RAII code, then get a debrief referencing that same question.

## When Agora Runs

Agora is the default post-plan flow. After the planner produces an implementation plan and the user accepts it, agora takes over. It can also be invoked directly with `/anchor agora`.

Agora requires an accepted implementation plan in `data/curriculum.md`. If no plan exists, route to `planner` mode first.

## Pre-Flight

Before starting:

1. Read `data/curriculum.md` to get the implementation plan and concept gaps
2. Read `data/knowledge-map.md` to get current understanding tiers
3. Read `modes/_profile.md` for user's learning style and scaffolding preferences
4. Read `{project_path}/anchor/project.md` to ground questions and code in the project spec
5. Read `{project_path}/anchor/background.md` to ground questions in the user's existing knowledge
6. Read the current session log (if continuing a session)
7. Run `node validate-project.mjs {project_path}` to verify the project is safe

If curriculum.md doesn't have a plan yet, route to `planner` mode first.
If validate-project fails, do NOT proceed with writing. Report the error and ask the user to fix it.

## Per-Component Flow

For each component in the accepted implementation plan, in build order:

### 1. Identify Concept Gaps

From the curriculum's concept gaps table, find all gaps associated with this component. Skip any concept already at tier 3 (Familiar) or tier 4 (Strong) — those don't need Socratic confrontation.

### 2. Socratic Gate (per gap concept)

For each gap concept (tier 1 or 2):

**Question generation** (same rubric as `socratic.md`):

1. **Grounded in the implementation plan:** Reference the specific component and decision from the accepted plan.
2. **Grounded in the project:** Reference the user's actual project spec, not generic textbook scenarios.
3. **Grounded in the user's existing knowledge (from background.md):** Frame questions as translations when possible. "You've used context managers in Python. Your C++ plan uses unique_ptr for the same purpose..."
4. **Grounded in real sources:** Use WebSearch to find 1-2 authoritative sources. Reference in the debrief.
5. **Calibrated to tier:**

| Current Tier | Question Style |
|-------------|---------------|
| 1 (Untouched) | Foundational: "Your plan uses {X} for {component}. What problem does {X} solve?" |
| 2 (Exposed) | Mechanistic: "Walk me through what happens when {specific scenario from your plan}" |

6. **One concept per question.** Never generic.

**Answer evaluation** (same rubric as `socratic.md`):

- **Strong:** Correct reasoning, references project specifics, explains "why." → Ask ONE follow-up. If also strong → gate opens, record as Strong (tier 4). If weak → gate opens, record as Familiar (tier 3).
- **Familiar:** Generally correct, missing depth, explains "what" but not "why." → Ask ONE drill-down. If strong → gate opens, record as Familiar (tier 3). If weak → gate opens, record as Exposed (tier 2).
- **Weak / IDK:** Gate opens immediately. Record as Exposed (tier 2). No follow-up. Explain the concept concisely.

**Gate always opens after at most 2 exchanges.** Never extend to a third.

**After each Socratic exchange:**
- Update `data/knowledge-map.md` immediately (do not batch).
- Write to the session log.
- If the user skips, record as "Skipped" and move on.

### 3. Scaffold

After the Socratic gate for this component's concepts, scaffold the component's code.

**Project analysis** (same as `forge.md`):
1. Structure scan: Use Glob to discover project directory, language, framework, entry point, naming conventions.
2. Convention detection: Read 2-3 existing source files for code style, import patterns, test patterns, error handling.
3. Placement decision: Follow existing project conventions.

**Scaffold principles** (same as `forge.md`):
1. Minimal but complete — everything runs, no stubs, no TODOs.
2. Commented for learning — inline comments explain WHY, especially in areas the user struggled with in the Socratic gate.
3. Convention-compliant — follows user's existing project conventions.
4. No magic — the user can read every line.
5. Connected to the concept — code directly illustrates the concept tested in the Socratic gate.

**Write protocol** (same as `forge.md` — CRITICAL):

1. Show the plan:
   ```
   I'm going to create/modify these files in your project:

   | Action | Path | Description |
   |--------|------|-------------|
   | CREATE | src/cli.h | Config struct and CLI parsing |
   | CREATE | src/cli.cpp | Parse --model and --image args |

   Key concept covered: {concept from Socratic gate}
   ```
2. Wait for explicit user confirmation.
3. Write the code.
4. Show a summary highlighting key concept areas.

### 4. Debrief

After scaffolding this component, deliver a targeted debrief:

```markdown
## Debrief: {Component Name}

### What was built
{1-2 sentence summary}

### Key concept: {concept from Socratic gate}
{How this concept appears in the scaffolded code. Reference specific files and line ranges.
Connect to the Socratic question if the user struggled.}

### Why this approach
{Why this implementation was chosen. What tradeoffs were made.}

### What to look at
1. `{file}:{line_range}` -- {what this demonstrates}
2. `{file}:{line_range}` -- {what this demonstrates}

### Sources
- {source title} -- {what it explains}
```

**Depth calibration:**
- If the user answered Weak/IDK → detailed debrief, walk through code step by step.
- If Familiar → moderate debrief, highlight key connections.
- If Strong → brief, just note where the concept appears.

### 5. Session Log

After each component (Socratic + scaffold combined):

```
### Component: {component_name}

#### Socratic
- Concept: {concept_name}
- Question: {exact question}
- Answer quality: {Strong | Familiar | Weak | IDK}
- Tier before: {tier} → Tier after: {tier}
- Explanation given: {yes/no}
- Flagged for revisit: {yes/no}
- Sources consulted: {list}

#### Scaffold
- Files created: {list}
- Files modified: {list}
- Key concept addressed: {concept}
- User Socratic tier: {tier label}
- Debrief depth: {detailed | moderate | brief}
- User confirmed write: {yes/no}
```

### 6. Move to Next Component

Repeat the flow for the next component in the implementation plan.

## When Scaffolding Is Not Appropriate

If the concept is abstract (no component mapping) or the project structure doesn't exist yet, skip scaffolding for that component and deliver an extended debrief instead:

```
### Extended Debrief: {Concept}

This concept doesn't map to a specific component yet.
Here's what you need to understand for when it does:

{Thorough explanation grounded in the project spec}

### When you encounter this
{Specific scenarios where this concept will matter}

### What to read next
{Sources for deeper understanding}
```

## After All Components

When every component in the plan is done:

> "All components built. Key concepts to revisit: {list of Exposed concepts}."
> "Run `/anchor review` for a session summary."

If some concepts were skipped:
> "Skipped concepts: {list}. These won't have targeted comments in the code. Run `/anchor revisit` when you're ready."

## Transition from Planner

When the planner finishes and the user accepts the plan, route to agora:

> "Plan locked in. Starting with the first component: **{component_name}**."
> "I'll walk you through the concepts you need, then scaffold the code for each component."
> "Concept gaps to confront: {count} across {count} components."