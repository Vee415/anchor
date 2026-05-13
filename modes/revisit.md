# Mode: revisit -- Revisit Previously Weak Areas

Targets concepts where the user previously showed weak or "I don't know" answers. Uses spaced repetition logic to schedule revisits at increasing intervals.

## Spaced Repetition Schedule

| After first exposure (tier 2) | Revisit in the next session |
| After familiar revisit (stayed tier 3) | Revisit in session N+3 |
| After strong revisit (promoted to tier 3 or 4) | Remove from revisit queue |
| After regression (tier 3 → tier 2) | Revisit in the next session |

The revisit interval increases as the user demonstrates retention. If they forget, the interval resets.

## Flow

1. Read `data/knowledge-map.md` -- find all tier-2 ("Exposed") topics
2. Read `modes/_profile.md` -- check if any are priority topics
3. Read session logs in `data/sessions/` -- check when each was last revisited
4. Read `data/curriculum.md` -- check dependencies (don't revisit a topic if its prerequisite is also tier 2)

5. Select topics that are due for revisit:
   - Tier 2 topics that haven't been revisited yet → due immediately
   - Tier 2 topics last revisited 1+ sessions ago → due
   - Tier 3 topics that showed weakness in the last session → due
   - Tier 3 topics that were recently promoted → not due yet (give them time)

6. **Order the revisit queue:**
   - Priority topics first (from _profile.md)
   - Then by dependency order (prerequisites before dependents)
   - Then by recency (older weak spots first)

7. For each due topic:
   a. Generate a NEW question (not the same one from the original session)
   b. The question should approach the concept from a different angle
   c. Use the Socratic evaluation rubric from `modes/socratic.md`
   d. If the user now answers Strong or Familiar → promote tier
   e. If still Weak/IDK → keep at Exposed, schedule another revisit

## Question Variation

When revisiting, DO NOT repeat the original question. Instead:

| Original question type | Revisit question type |
|----------------------|---------------------|
| "Why X over Y?" | "What happens to X when {edge case}?" |
| "Walk me through Z" | "Draw the flow: when A happens, what calls what?" |
| "What problem does X solve?" | "Your project uses X here. If we removed X, what would break?" |
| Foundational ("what is X") | Trade-off ("when would you NOT use X?") |
| Trade-off ("X vs Y") | Mechanistic ("how does X handle {failure mode}?") |
| Mechanistic ("how does X work") | Edge case ("what happens when X receives {bad input}?") |

The goal is to test whether the user truly understands the concept, not whether they memorized the answer to the original question.

## Regression Detection

If a topic was tier 3 (Familiar) but the revisit shows Weak/IDK:

- Demote to tier 2 (Exposed) in knowledge-map.md
- Add a note: "Regression: tier 3 → tier 2 on session {N}"
- Schedule another revisit for the next session
- Be encouraging, not discouraging:
  > "It's normal to forget things between sessions. Let me explain {concept} again and we'll revisit it soon."

## Session Log Entry

After each revisit exchange:

```
### Revisit: {topic_name}
- Original question: {brief reference to original}
- Revisit question: {new question asked}
- Answer quality: {Strong | Familiar | Weak | IDK}
- Tier before: {tier} → Tier after: {tier}
- Regression: {yes/no}
- Next revisit: {session N+X}
```

## When No Topics Are Due

If no topics are due for revisit (all tier 2 topics were recently revisited, all tier 3+ are stable):

> "No weak areas are due for revisit right now. You're in good shape!"
>
> "Run `/anchor socratic {topic}` to tackle a new topic, or `/anchor planner` to see your full curriculum."