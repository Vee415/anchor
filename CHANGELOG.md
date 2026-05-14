# Changelog

All notable changes to Anchor are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- _Nothing yet — see [ROADMAP.md](ROADMAP.md) for planned work_

## [0.2.0] - 2026-05-13

### Added

- `agora` mode — interleaved Socratic questioning + code scaffolding per component. Concepts stay fresh because code follows questions immediately
- Mode selection after plan acceptance — planner presents agora, socratic, and forge with descriptions. No default, user must choose
- `background.md` prompt in onboarding with explicit skip option

### Changed

- Renamed `implementer` mode to `forge`. All references updated (SKILL.md, CLAUDE.md, planner.md, socratic.md, _shared.md, _profile.template.md, DATA_CONTRACT.md, update-system.mjs)
- Simplified onboarding — removed Step 5 (gap analysis). Onboarding now only collects raw materials (project path, project.md, skills.md, background.md). Planner handles gap analysis
- Curriculum and knowledge-map now start empty. Planner populates them during `/anchor plan`

### Removed

- `modes/implementer.md` — replaced by `modes/forge.md`

## [0.1.0] - 2026-05-12

### Added

- Socratic questioning mode with gate logic — "I don't know" is always valid
- Implementer (code scaffolding) mode with debrief
- Planner mode — reads project.md, produces implementation plan, identifies concept gaps
- Reviewer mode — session summary + weak area report
- Revisit mode — revisit previously weak areas
- Onboarding flow — first-session setup for profile, project path, skills
- Understanding tier tracking (Untouched → Exposed → Familiar → Strong)
- Knowledge-map.md for longitudinal understanding across sessions
- Curriculum.md for ordered topic list
- Session logs (append-only) in `data/sessions/`
- Data contract separating user layer (never auto-updated) from system layer (safe to update)
- `doctor.mjs` health check for required files
- `session-index.mjs` for parsing session logs
- `validate-project.mjs` for verifying user project structure
- `update-system.mjs` for safe auto-updates

[0.2.0]: https://github.com/Vee415/anchor/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/Vee415/anchor/releases/tag/v0.1.0