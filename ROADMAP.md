# Anchor Roadmap

This is a living document. Priorities shift based on real usage — v0.2's self-critique drives v0.3's scope.

## v0.3 — Make Learning Stick

The #1 problem: users forget between sessions, and tiers are too coarse to act on.

- [ ] Auto-schedule revisit — add `next_review` dates to knowledge-map.md, `/anchor revisit` prioritizes overdue concepts
- [ ] Sub-gap tracking — record specific misunderstandings, not just tier labels. "Knows std::move transfers ownership but not that original becomes nullptr" is actionable; "Familiar" is not
- [ ] Mandate background.md — make it required in onboarding (3 questions about past experience). The biggest lever for question quality with minimal effort

## v0.4 — Scale Gracefully

Projects with 20+ concepts eat the prompt budget before the Socratic exchange starts.

- [ ] Prune prompt size — load only the current component's concepts into context, not the entire curriculum
- [ ] Session continuity — inject a compressed summary of prior sessions at session start to fight single-session amnesia

## v0.5 — Transfer Knowledge

Concepts should bridge across components and projects, not stay siloed.

- [ ] Cross-project concept transfer — when scaffolding, call out patterns the user has already seen ("you used RAII in Component X, same idea here")
- [ ] Spaced repetition scheduling — tier-2 concepts queue for review at 2d/7d/30d intervals automatically

---

Past versions: [CHANGELOG.md](CHANGELOG.md)