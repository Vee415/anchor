# Mode: onboard -- First Session Setup

Run when ANY of these are missing:
- `config/profile.yml` (not profile.example.yml)
- `modes/_profile.md` (not _profile.template.md)
- `data/curriculum.md`
- `data/knowledge-map.md`

Onboarding collects the raw materials. The planner mode owns the implementation plan and gap analysis -- onboarding does NOT produce them.

## Step 1: Project Path (required)

Ask:
> "What project are you working on? Give me the absolute path to the project root."
>
> "The project must have an `anchor/` folder (I'll help you create it) containing:"
> "- `project.md` -- spec of what you're building"
> "- `skills.md` -- honest self-assessment of your skill levels"
> "- `background.md` -- past projects, proof points, transferable knowledge (optional but recommended)"

If the user provides a path:
1. Verify the path exists: use Glob to check the directory
2. If `anchor/` subfolder doesn't exist, create it
3. Check for `project.md` and `skills.md` inside the `anchor/` subfolder
4. If they exist, read them. If not, proceed to Steps 2 and 3.

## Step 2: project.md (required)

If `project.md` is missing in the project's `anchor/` folder:

> "I need to understand what you're building. Create `project.md` in your project's `anchor/` folder with this structure:"
> (show the template from `templates/project.example.md`)
>
> "You can either:"
> "1. Write it yourself and tell me when it's ready"
> "2. Describe your project to me and I'll draft it for you"

If the user wants help drafting:
- Ask: "What are you building? What's the goal in one paragraph?"
- Ask: "What are the main components or modules?"
- Ask: "What tech stack are you using and why?"
- Ask: "What concepts do you think you'll need to understand?"
- Generate project.md following the template, filling in from their answers
- Write it to `{project_path}/anchor/project.md`

## Step 3: skills.md (required)

If `skills.md` is missing:

> "I need an honest self-assessment. Create `skills.md` in your project's `anchor/` folder with:"
> (show the template from `templates/skills.example.md`)
>
> "Be honest -- the system works better when you're honest about gaps."
> "'I don't know' is always a valid answer in this system."
>
> "You can either:"
> "1. Write it yourself"
> "2. Tell me about your experience and I'll draft it"

If the user wants help drafting:
- Ask: "For each technology in your stack, how would you rate yourself? (beginner / familiar / comfortable / strong)"
- Ask: "What have you actually built or done with each?"
- Ask: "Where do you feel the biggest gaps are?"
- Generate skills.md following the template

## Step 3.5: background.md (recommended, not required)

If `background.md` is missing:

> "One more thing that makes a big difference: `background.md`."
> "This is where you tell me about your past projects, roles, and what you already understand from other languages or frameworks."
> "It lets me ask better questions -- like 'You've used context managers in Python. How does that compare to C++ RAII?' instead of generic textbook questions."
>
> "You can either:"
> "1. Write it yourself (see the template)"
> "2. Tell me about your background and I'll draft it"
> "3. Skip for now -- the system works without it"

If the user says skip or can't provide it, move on immediately. Do not push. The system works fine without it -- Socratic questions will just be less grounded in their existing knowledge.

If the user wants help drafting:
- Ask: "What's your current role or focus area?"
- Ask: "Tell me about 2-3 projects you've built. What tech stack, what did you own, what did you learn?"
- Ask: "Any specific achievements with numbers? (e.g., 'reduced latency by 80%')"
- Ask: "What do you understand deeply in one language that you need to translate to this project's stack?"
- Generate background.md following the template

## Step 4: Profile Setup

If `config/profile.yml` is missing:
1. Copy from `config/profile.example.yml`
2. Fill in `project_path` from Step 1
3. Ask for the user's name (optional but recommended)
4. Save

If `modes/_profile.md` is missing:
1. Copy from `modes/_profile.template.md` silently
2. Do NOT fill it in -- the user customizes this over time through interactions

## Step 5: Seed Files

Create empty seed files so the system knows onboarding is complete:

### curriculum.md
Write `data/curriculum.md` with just a header -- the planner mode will populate it:
```
# Curriculum

<!-- Populated by /anchor plan -->
```

### knowledge-map.md
Write `data/knowledge-map.md` with just the header and legend -- the planner mode will populate it:
```
# Knowledge Map

<!-- Populated by /anchor plan -->

## Tier Legend
- 4 = Strong | 3 = Familiar | 2 = Exposed | 1 = Untouched
```

Do NOT produce an implementation plan, gap analysis, or concept list during onboarding. That is the planner's job.

## Step 6: Get to Know the User (important for quality)

After the basics are set up, proactively ask for more context. The better the system knows the user, the better the Socratic questions:

> "The basics are ready. But the system works much better when it knows you well. Can you tell me more about:"
> "- How do you learn best? (code first, concepts first, by doing, by reading?)"
> "- Any preferences for how I scaffold code? (TypeScript vs JS, functional vs OOP, comments style?)"
> "- What areas of your project are you most worried about? What would you avoid if you could?"
> "- What's your strongest skill? What's the thing you'd lead with in an interview?"
>
> "The more context you give me, the better I can tailor questions to you."

Store any insights in `modes/_profile.md` (learning style, scaffolding preferences, priority topics, weak areas). Do NOT put this in `modes/_shared.md`.

**After every Socratic session, learn.** If the user says "that question was too easy" or "I actually do understand this, you just asked the wrong angle", update `modes/_profile.md` accordingly.

## Step 7: Ready

Once all files exist, confirm:
> "You're all set! Your project and skills are loaded."
> "Run `/anchor plan` to create your implementation plan and identify concept gaps."
>
> "Everything is customizable -- just ask me to change anything."

Then suggest:
> "Tip: The planner reads your project.md first to create an implementation plan, then checks your skills.md to find concept gaps. As your project evolves, update project.md and re-run `/anchor plan`."