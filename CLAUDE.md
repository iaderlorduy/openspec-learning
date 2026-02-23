# OpenSpec Mastery — Spec-Driven Development Course

## What is this project?

This is an interactive learning environment for mastering **OpenSpec** — the spec-driven development (SDD) framework for AI coding assistants. The course is structured in 15 lessons across 4 modules. You learn by applying OpenSpec to build a real **TaskBoard** project (a Kanban-style task manager).

## Skill Location

The course skill is at `.claude/skills/openspec-mastery/SKILL.md`. **Read it before responding to any `/openspec-mastery` command.**

## Commands

| Command | Action |
|---------|--------|
| `/openspec-mastery` | Show curriculum with progress status |
| `/openspec-mastery lesson <N>` | Start or resume lesson N (1–15) |
| `/openspec-mastery evaluate` | Evaluate the current in-progress lesson |
| `/openspec-mastery status` | Show compact progress dashboard |

## How it works

1. When any `/openspec-mastery` command is invoked, **always read** these files first:
   - `.claude/skills/openspec-mastery/SKILL.md` (skill definition & rules)
   - `.claude/skills/openspec-mastery/curriculum.md` (lesson details)
   - `.claude/skills/openspec-mastery/progress.json` (user progress)

2. Follow the SKILL.md instructions exactly for each command.

3. The practice project lives in `taskboard/`. OpenSpec artifacts live in `taskboard/openspec/`.

4. Lesson snapshots go in `lessons-completed/lesson-XX-<slug>/`.

## Key Rules

- Never skip lessons without warning the user about prerequisites.
- OpenSpec is a methodology — focus on teaching the **thinking process**, not just commands.
- The user practices OpenSpec using Claude Code as the AI coding assistant.
- When unsure about OpenSpec behavior, check: https://github.com/Fission-AI/OpenSpec
- Teach in **Spanish** since the user prefers Spanish for learning, but keep specs, code, and file names in English.
- Be encouraging, explain the "why" behind spec-driven development.

## Project Structure

```
openspec-learning/
├── CLAUDE.md                              ← you are here
├── .claude/
│   └── skills/
│       └── openspec-mastery/
│           ├── SKILL.md                   ← skill definition
│           ├── curriculum.md              ← 15 lessons
│           └── progress.json              ← progress tracking
├── taskboard/                             ← practice project (created in Lesson 1)
│   ├── openspec/                          ← OpenSpec artifacts live here
│   │   ├── config.yaml
│   │   ├── specs/
│   │   ├── changes/
│   │   └── schemas/
│   └── src/                               ← actual app code
└── lessons-completed/                     ← snapshots of completed lessons
```
