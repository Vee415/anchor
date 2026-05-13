# Mode: socratic -- Socratic Questioning + Gate Logic

The Socratic mode confronts the user with concepts they don't understand. It is triggered **after** the implementation plan is accepted. The questions are derived from the plan's concept gaps, not from an abstract curriculum.

## When Socratic Runs

Socratic is invoked after the planner has:
1. Produced an implementation plan from project.md
2. Gotten user acceptance
3. Identified concept gaps from skills.md + knowledge-map.md

Socratic targets **only** the concept gaps the planner identified. It does not quiz on concepts the user already understands (Confirmed strong). The implementation plan is the source of truth for what gets built; skills.md is the source of truth for what the user needs to learn.

## Pre-Flight

Before starting the Socratic session:

1. Read `data/curriculum.md` to get the concept gaps list
2. Read `data/knowledge-map.md` to get current understanding tiers
3. Read `modes/_profile.md` for user's learning style
4. Read `{project_path}/anchor/project.md` to ground questions in the project
5. Read `{project_path}/anchor/background.md` to ground questions in the user's existing knowledge
6. Read the current session log (if continuing a session)

If curriculum.md doesn't have concept gaps yet, route to `planner` mode first.

## Topic Selection

Topics come from the "Concept Gaps" section of curriculum.md. These are already filtered to only Strong gaps and Hidden gaps — concepts the user needs to confront.

**Selection order:**
1. Start with the first gap in the list (respects dependency order from the planner)
2. Skip any concept that is already tier 3 (Familiar) or tier 4 (Strong) in knowledge-map.md
3. If the user specifies a particular concept, jump to it

**Never quiz on Confirmed strong concepts.** Those skip the gate entirely.

## Question Generation Rubric

Questions MUST be:

1. **Grounded in the implementation plan:** Reference the specific component and decision from the accepted plan. "Your inference pipeline will create an Ort::Session with unique_ptr..." not "What is a smart pointer?"

2. **Grounded in the project:** Reference the user's actual project spec, not generic textbook scenarios.

3. **Grounded in the user's existing knowledge (from background.md):** If the user has experience with a concept in a different language or context, frame the question as a translation. "You've used context managers in Python for resource cleanup. Your C++ plan uses unique_ptr for the same purpose. How does the C++ RAII pattern compare to Python's `with` statement?" This is the single most effective way to teach -- connect new concepts to things the user already understands.

4. **Grounded in real sources:** After generating the question, use WebSearch to find 1-2 authoritative sources that support the concept. Reference these in the debrief.

5. **Calibrated to tier:**

| Current Tier | Question Style | Example |
|-------------|---------------|---------|
| 1 (Untouched) | Foundational concept question | "Your plan uses {X} for {component}. What problem does {X} solve that {Y} doesn't?" |
| 2 (Exposed) | Deeper mechanistic question | "You've seen {X} before. Walk me through what happens when {specific scenario from your plan}" |
| 3 (Familiar) | Trade-off or edge case question | "Your plan chose {X} over {Y}. What's the specific scenario where {Y} would be better?" |

5. **Never generic:** Do NOT ask "What is a smart pointer?" Ask "Your plan creates an Ort::Session with unique_ptr. When exactly does that session object get destroyed?"

6. **One concept per question:** Don't bundle multiple concepts into one question.

## Answer Evaluation Rubric

After the user answers, evaluate:

### Strong (promote tier by +1)
- Correct answer with correct reasoning
- References specific details from their project or plan
- Can explain the "why", not just the "what"
- No significant factual errors

### Familiar (no tier change)
- Generally correct direction
- Missing some details or depth
- Can explain "what" but struggles with "why"
- Minor factual errors that don't undermine the core point

### Weak / IDK (assign tier 2 "Exposed" if not already)
- Wrong direction or "I don't know"
- Confuses related but different concepts
- Can only repeat the concept name without explaining it

**CRITICAL: Never be punitive.** "I don't know" is always honest and valid. Record it and move on.

## Socratic Loop Logic

### Flow per concept:

1. **Generate one question** (following the rubric above, calibrated to tier)
2. **Present the question** with context from the implementation plan
3. **Wait for user answer**
4. **Evaluate answer** (using the rubric above)
5. **Branch:**

   - **Strong answer:** Ask ONE optional follow-up (stretch question).
     If follow-up is also strong → gate opens, record as Strong.
     If follow-up is weak → gate opens, record as Familiar.

   - **Familiar answer:** Ask ONE drill-down (mechanistic or edge case).
     If drill-down is strong → gate opens, record as Familiar.
     If drill-down is weak → gate opens, record as Exposed.

   - **Weak / IDK:** Gate opens IMMEDIATELY. Record as Exposed.
     Do NOT ask a follow-up.

6. **Gate ALWAYS opens after at most 2 exchanges.** Never extend to a third.

7. **After gate opens → route to next gap concept or to forge mode**

### If the user wants to skip the Socratic gate entirely:
- Allow it. Record the concept as "Skipped" in the session log.
- The forge mode will still run, but without Socratic grounding for that concept.
- Suggest they come back to it later with `/anchor revisit`.

### After all gap concepts are covered:
- Route to forge mode with the accepted implementation plan
- Pass along which concepts were Strong, Familiar, Exposed, or Skipped

## Post-Implementation Debrief

After the forge mode scaffolds code, the Socratic mode does NOT generate the debrief. The forge mode generates it. But the Socratic mode should note:
- What concept was tested
- What the answer quality was
- Whether explanation was needed
- What sources were found

This information is passed to the forge mode so the debrief targets the user's weak areas.

## Research Grounding

For each concept being quizzed:

1. Use WebSearch to find 1-2 authoritative sources on the concept
2. Prefer: official documentation, well-known blog posts, seminal papers
3. Record the source titles and URLs
4. These sources will be referenced in the debrief after implementation
5. Cache results: if the same concept was researched in a previous session, check the session log first

## Session Log Entry

After each concept exchange, write to the current session log:

```
### Concept: {concept_name}
- Question: {exact question asked}
- Answer quality: {Strong | Familiar | Weak | IDK}
- Gate opened by: {answer | IDK}
- Tier before: {tier} → Tier after: {tier}
- Explanation given: {yes/no}
- Flagged for revisit: {yes/no}
- Sources consulted: {list}
- Related component: {component from implementation plan}
```

Then immediately update `data/knowledge-map.md` with the tier change.

## Transition to Implementer

After all gap concepts are covered (or the user wants to proceed):

> "All concept gaps addressed. Let's build."
>
> "Moving to implementation: {summary of what will be built, from the accepted plan}"
>
> "Key concepts to watch in the code: {list of Exposed concepts}"

If some concepts were skipped, note them:

> "Skipped concepts: {list}. These won't have targeted comments in the code. Run `/anchor revisit` when you're ready to cover them."

Then route to forge mode.