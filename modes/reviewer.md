# Mode: reviewer -- End-of-Session Summary + Weak Area Report

Run at the end of every session (or when the user asks for a review).

## Data Gathering

1. Read the current session log from `data/sessions/session-{NNN}.md`
2. Read `data/knowledge-map.md` for cross-session context
3. Read `data/curriculum.md` for progress context
4. Read `modes/_profile.md` for priority context

## Session Summary Format

```markdown
## Session Summary -- {date}

### Topics Covered
| Topic | Answer Quality | Tier Change | Flagged for Revisit |
|-------|---------------|-------------|---------------------|
| {topic} | {Strong/Familiar/Weak/IDK} | {before} → {after} | {yes/no} |

### Code Scaffolded
| Component | Files Created | Files Modified |
|-----------|--------------|---------------|
| {component} | {list} | {list} |

### Concepts Explained (Debrief)
- {concept}: {brief note from debrief}

### Progress
- Topics cleared (tier 4): {N}/{total}
- Topics familiar (tier 3): {N}/{total}
- Topics exposed (tier 2): {N}/{total}
- Topics untouched (tier 1): {N}/{total}
```

## Weak Area Report

After the session summary, list all tier-2 ("Exposed") topics:

```markdown
### Weak Areas to Revisit
| Topic | Session First Encountered | Sessions Since | Self-Assessed Level |
|-------|--------------------------|---------------|---------------------|
| {topic} | session-{NNN} | {N} | {level} |

Run `/anchor revisit` to review these areas in a future session.
```

## Progress Visualization

Show a simple visual of the curriculum progress:

```
Curriculum Progress: {cleared}/{total} cleared

  [===---] 37% complete

  Cleared:    ████░░░░░░  4 topics
  Familiar:   ██░░░░░░░░  2 topics
  Exposed:    ███░░░░░░░  3 topics
  Untouched:  █░░░░░░░░░  1 topic
```

## Post-Session Actions

1. **Update `data/knowledge-map.md`** with any tier changes from this session that haven't been written yet
2. **Write the session summary** to the session log (append to the same file)
3. **If any topics were promoted**, celebrate:
   > "You leveled up on {topic} -- from {before} to {after}."
4. **If any hidden gaps were discovered** (self-assessed high but measured low), note them:
   > "Heads up: you rated yourself {level} on {topic}, but the Socratic session showed gaps. This isn't a problem -- it means you're being challenged in the right areas."

## Recommendations

Based on the session results, suggest:

1. **Next topic to tackle** (from curriculum, respecting dependencies)
2. **Topics to revisit** (from the weak area report)
3. **Project.md updates** if any new components or concepts were discovered during the session

```
Recommended next steps:
  1. /anchor socratic {next_topic} -- continue with the next topic in your curriculum
  2. /anchor revisit -- review the {N} weak areas from this session
  3. Update project.md with any new components you discovered
```