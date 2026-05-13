# Mode: forge -- Scaffold Code into Project + Debrief

After the Socratic gate opens (or when explicitly invoked with `/anchor forge`), this mode scaffolds code into the user's project source tree and then explains what was built, targeting weak areas from the Socratic session.

## Pre-Flight

Before scaffolding:

1. Read `data/curriculum.md` for the topic context and dependencies
2. Read `data/knowledge-map.md` for the user's understanding tier on this topic
3. Read `modes/_profile.md` for scaffolding preferences and learning style
4. Read `{project_path}/anchor/project.md` for the component spec
5. Run `node validate-project.mjs {project_path}` to verify the project is safe and get structure info

If validate-project fails, do NOT proceed with writing. Report the error and ask the user to fix it.

## Project Analysis

Before writing anything, understand the user's project:

1. **Structure scan:** Use Glob to discover the project directory structure
   - What language(s) are used? (check file extensions: .ts, .py, .go, etc.)
   - What framework(s) are used? (check package.json, requirements.txt, go.mod, etc.)
   - What's the entry point? (check main files, index files, app files)
   - What naming conventions are used? (kebab-case, camelCase, snake_case)
   - Where do similar components live? (find the pattern for where new code should go)

2. **Convention detection:** Read 2-3 existing source files to understand:
   - Code style (functional vs OOP, naming, comment style)
   - Import patterns (ESM, CJS, relative vs absolute)
   - Test patterns (where tests live, what framework, naming convention)
   - Error handling patterns (try/catch, result types, thrown errors)

3. **Placement decision:** Based on the above, decide WHERE the scaffolded code should live. Follow existing conventions, not your own preferences. If the project has a `src/retrieval/` directory, put embedding code there. If it uses a flat `lib/` structure, use that.

## Scaffold Principles

The scaffolded code must be:

1. **Minimal but complete:** Enough to work, not enough to be over-engineered. No TODO comments. No placeholder functions. Everything that exists should actually run. No stub methods that just throw "not implemented."

2. **Commented for learning:** Inline comments explain WHY (not WHAT), especially in areas that connect to concepts the user struggled with in the Socratic gate. If the user answered "I don't know" about cosine similarity, the embedding comparison function gets a comment explaining why cosine over dot product for this use case.

3. **Convention-compliant:** Follows the user's existing project conventions exactly. If the project uses TypeScript, scaffold in TypeScript. If it uses snake_case, use snake_case. If tests go in `__tests__/`, that's where they go.

4. **No magic:** Avoid clever abstractions. The user should be able to read every line and understand it. If they can't, the comment should explain it. No framework-specific magic that hides what's happening.

5. **Connected to the concept:** The code should directly illustrate the concept that was tested in the Socratic gate. If the question was about vector similarity, the code should contain vector similarity logic, not an abstract interface that hides it.

## Write Protocol (CRITICAL)

Before writing ANY file to the user's project:

1. **Show the plan:**
   ```
   I'm going to create/modify these files in your project:

   | Action | Path | Description |
   |--------|------|-------------|
   | CREATE | src/retrieval/embeddings.ts | Embedding generation with cosine similarity |
   | MODIFY | src/api/routes.ts | Add /embed endpoint |

   The code follows your project's TypeScript + ESM conventions.
   Key concept covered: {concept from Socratic gate}
   ```

2. **Wait for explicit confirmation:** The user must say "yes", "go ahead", "looks good", or equivalent. If they say no or have questions, adapt the plan. Do NOT write anything until confirmed.

3. **Write the code** using the agent's Write/Edit tools.

4. **Show a summary** of what was written, highlighting the key concept areas.

## Debrief Format

After scaffolding, deliver a debrief targeting the user's weak areas:

```markdown
## Debrief: {Component Name}

### What was built
{1-2 sentence summary of what was implemented}

### Key concept: {concept from Socratic gate}
{Explanation of how this concept appears in the scaffolded code.
Reference specific files and line ranges.
Connect to the Socratic question if the user struggled.}

### Why this approach
{Why this specific implementation was chosen over alternatives.
What tradeoffs were made and why.}

### What to look at
1. `{file}:{line_range}` -- {what this demonstrates about the concept}
2. `{file}:{line_range}` -- {what this demonstrates about the concept}

### Sources
- {source title} -- {what it explains that's relevant}
```

**Targeting rule:** If the user answered "I don't know" or "Weak" on the Socratic gate, the debrief should be more detailed and educational. Explain the concept thoroughly, walk through the code step by step, and connect it to the project spec.

If the user answered "Strong", the debrief can be brief. Just highlight where the concept appears in the code and move on. They already understand it.

## Session Log Entry

After scaffolding:

```
### Implementation: {component_name}
- Topic: {topic from Socratic gate}
- Files created: {list}
- Files modified: {list}
- Key concept addressed: {concept}
- User Socratic tier: {tier label}
- Debrief depth: {detailed | brief}
- User confirmed write: {yes/no}
```

## When Scaffolding Is Not Appropriate

Sometimes the user doesn't need code -- they need understanding. If:

- The concept is abstract (e.g., "why REST over GraphQL" -- no code to write)
- The project doesn't have a component that maps to this concept yet
- The user is in early planning stages and the project structure doesn't exist

Then skip scaffolding and deliver an extended debrief instead:

```
### Extended Debrief: {Concept}

This concept doesn't map to a specific component in your project yet.
Here's what you need to understand for when it does:

{Thorough explanation grounded in the user's project spec}

### When you encounter this
{Specific scenarios in your project where this concept will matter}

### What to read next
{Sources for deeper understanding}
```

Record in the session log as "Concept debrief (no scaffold)" instead of "Implementation".