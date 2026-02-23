# OpenSpec Mastery — Curriculum

## Module 1: Foundations (Lessons 1–4)

### Lesson 1: Why Spec-Driven Development?
- **Objectives:** Understand the problem OpenSpec solves, SDD philosophy, how it compares to "vibe coding"
- **Concepts:** Spec-driven development, the cost of vague prompts, "agree before you build", brownfield-first design, fluid vs rigid workflows
- **TaskBoard Evolution:** Create the TaskBoard project scaffold (TypeScript + Node.js). No OpenSpec yet — just a basic project with `package.json`, `tsconfig.json`, and a `src/` folder
- **Evaluation Criteria:**
  - `taskboard/` directory exists with `package.json` and `tsconfig.json`
  - Student can articulate why specs matter for AI coding (verbal or written)
  - Basic project compiles with `npx tsc --noEmit`
- **Key Files:** `taskboard/package.json`, `taskboard/tsconfig.json`, `taskboard/src/index.ts`

### Lesson 2: Installing & Initializing OpenSpec
- **Objectives:** Install OpenSpec CLI, initialize it in a project, understand the generated folder structure
- **Concepts:** `npx openspec init`, tool configuration (Claude Code), `openspec/` directory structure, `config.yaml`, the difference between CLI commands and slash commands
- **TaskBoard Evolution:** Initialize OpenSpec in the TaskBoard project, configure it for Claude Code, explore the generated files
- **Evaluation Criteria:**
  - `openspec init` has been run successfully inside `taskboard/`
  - `taskboard/openspec/config.yaml` exists
  - Claude Code skill files are generated (`.claude/skills/` or equivalent)
  - Student understands the dual-command context (course commands vs OpenSpec commands)
- **Key Files:** `taskboard/openspec/config.yaml`, generated skill files

### Lesson 3: The OPSX Workflow — Your First Change
- **Objectives:** Learn the complete OPSX workflow cycle, create your first change end-to-end
- **Concepts:** `/opsx:new`, `/opsx:ff` (fast-forward), `/opsx:apply`, `/opsx:verify`, `/opsx:archive`, change folders, artifact flow (proposal → specs → design → tasks)
- **TaskBoard Evolution:** Create a simple change: "add-board-model" — define the Board data model with id, name, description, createdAt
- **Evaluation Criteria:**
  - `taskboard/openspec/changes/add-board-model/` exists
  - `proposal.md` describes what and why
  - `specs/` folder contains requirements with scenarios
  - `design.md` describes the technical approach
  - `tasks.md` has an implementation checklist
  - Code is implemented matching the specs
  - Change is archived properly
- **Key Files:** All artifacts in `openspec/changes/add-board-model/`, `src/models/board.ts`

### Lesson 4: Understanding Artifacts in Depth
- **Objectives:** Deep dive into each artifact type — what makes a good proposal, spec, design, and task list
- **Concepts:** Proposal anatomy (motivation, scope, rollback), spec format (requirements, MUST/SHALL/SHOULD, Given/When/Then scenarios), design anatomy (approach, trade-offs, diagrams), tasks (ordered checklists with subtasks)
- **TaskBoard Evolution:** Create "add-card-model" change with deliberately high-quality artifacts. Card has: id, title, description, status, priority, assignee, boardId, columnId, dueDate, labels
- **Evaluation Criteria:**
  - Proposal includes motivation and scope
  - Specs use Given/When/Then scenarios correctly
  - At least 3 requirements with MUST/SHALL keywords
  - Design includes trade-offs considered
  - Tasks are granular with subtasks
  - All artifacts are well-written and coherent with each other
- **Key Files:** All artifacts in `openspec/changes/add-card-model/`, `src/models/card.ts`

---

## Module 2: Core Workflow Patterns (Lessons 5–8)

### Lesson 5: Iterative Changes with `/opsx:continue`
- **Objectives:** Learn to build artifacts incrementally instead of all-at-once, understand when to use continue vs fast-forward
- **Concepts:** `/opsx:continue` (create next artifact), artifact dependencies, iterative refinement, reviewing and editing artifacts before moving forward
- **TaskBoard Evolution:** Create "add-column-model" change using the incremental approach — create proposal first, review it, then continue to specs, review, etc.
- **Evaluation Criteria:**
  - Change was built incrementally (not with `/opsx:ff`)
  - Each artifact was reviewed and potentially edited before creating the next
  - Student can explain when to use `/opsx:continue` vs `/opsx:ff`
  - Column model is implemented: id, name, position, boardId, cards[]
- **Key Files:** All artifacts in `openspec/changes/add-column-model/`, `src/models/column.ts`

### Lesson 6: Exploration Before Commitment
- **Objectives:** Learn to think through ideas before committing to a change, use `/opsx:explore`
- **Concepts:** `/opsx:explore`, thinking vs committing, when to explore vs when to start a change, transitioning from exploration to `/opsx:new`
- **TaskBoard Evolution:** Explore the best approach for a REST API for boards (Express vs Hono vs Fastify). After exploration, create the "add-board-api" change with the chosen approach
- **Evaluation Criteria:**
  - Student used `/opsx:explore` to investigate options
  - Exploration led to an informed decision documented in the proposal
  - API change follows the full OPSX workflow
  - REST endpoints exist: GET /boards, GET /boards/:id, POST /boards, PUT /boards/:id, DELETE /boards/:id
- **Key Files:** Exploration notes, all artifacts in `openspec/changes/add-board-api/`, `src/routes/boards.ts`

### Lesson 7: Delta Specs — Modifying Existing Behavior
- **Objectives:** Understand delta specs — how to describe changes to existing specs rather than writing from scratch
- **Concepts:** Delta spec format (ADDED/MODIFIED/REMOVED sections), brownfield development, spec evolution, referencing existing specs
- **TaskBoard Evolution:** Create "add-card-api" change using delta specs that reference and extend the board API patterns. Then create "modify-board-add-owner" to modify the existing Board model adding an `ownerId` field
- **Evaluation Criteria:**
  - Delta specs correctly use ADDED/MODIFIED/REMOVED sections
  - "modify-board-add-owner" references the original board spec
  - Modified specs clearly show what changed vs what existed
  - Code changes match the delta spec
- **Key Files:** Artifacts with delta specs, updated `src/models/board.ts`, `src/routes/cards.ts`

### Lesson 8: Parallel Changes & Context Switching
- **Objectives:** Work on multiple changes simultaneously, switch between them, handle interrupts
- **Concepts:** Multiple active changes, context switching between changes, `/opsx:apply <change-name>`, prioritizing urgent changes, resuming work
- **TaskBoard Evolution:** Start "add-search-filter" change, get "interrupted" by urgent "fix-board-validation" bug fix, complete the fix, archive it, resume search feature
- **Evaluation Criteria:**
  - Two changes were active simultaneously
  - Bug fix was completed and archived while search was in progress
  - Search feature resumed correctly after the interruption
  - Both changes have complete artifact sets
  - Student can explain the workflow for handling interrupts
- **Key Files:** Both change folders and their artifacts, `src/routes/boards.ts` (validation), `src/utils/search.ts`

---

## Module 3: Advanced Patterns (Lessons 9–12)

### Lesson 9: Verification & Quality Checks
- **Objectives:** Use `/opsx:verify` effectively, understand completeness vs correctness vs coherence checks
- **Concepts:** `/opsx:verify`, completeness (all tasks done?), correctness (code matches specs?), coherence (design reflected in code?), handling verification warnings
- **TaskBoard Evolution:** Create "add-labels" change. After implementation, run verify and intentionally discover issues — missing test, design mismatch. Fix the issues, re-verify, then archive
- **Evaluation Criteria:**
  - `/opsx:verify` was run and produced results
  - Student identified and fixed at least one verification warning
  - Final verification passes cleanly (or with acknowledged warnings)
  - Labels feature works: create, assign to cards, filter by label
- **Key Files:** Artifacts in `openspec/changes/add-labels/`, `src/models/label.ts`, `src/routes/labels.ts`

### Lesson 10: Bulk Operations & Archive Management
- **Objectives:** Archive multiple changes at once, understand the archive structure, review past changes
- **Concepts:** `/opsx:bulk-archive`, archive directory structure, spec conflict detection, reviewing archived changes, spec history as documentation
- **TaskBoard Evolution:** Complete 2-3 small changes (add-due-dates, add-priority-sorting, add-card-comments) and bulk-archive them. Review the archive to see the project's evolution
- **Evaluation Criteria:**
  - At least 2 changes were bulk-archived
  - `openspec/changes/archive/` contains properly structured archives
  - Student can navigate the archive to find past decisions
  - Main specs in `openspec/specs/` reflect merged changes
- **Key Files:** Archive folders, updated `openspec/specs/`

### Lesson 11: Project Configuration & Rules
- **Objectives:** Customize OpenSpec behavior through config.yaml — context, rules, and conventions
- **Concepts:** `openspec/config.yaml`, project context (tech stack, API conventions), per-artifact rules, how config injects into AI prompts
- **TaskBoard Evolution:** Configure `config.yaml` with TaskBoard's tech stack (TypeScript, Express/Hono, Vitest), add rules like "Include rollback plan in proposals" and "Use Given/When/Then in specs"
- **Evaluation Criteria:**
  - `config.yaml` has meaningful `context` section with tech stack
  - At least 3 custom rules are defined for different artifact types
  - A new change created after config shows the rules being followed in generated artifacts
  - Student understands how config affects AI output
- **Key Files:** `taskboard/openspec/config.yaml`

### Lesson 12: Custom Schemas — Your Own Workflow
- **Objectives:** Create custom workflow schemas that match your team's process
- **Concepts:** `openspec schema init`, `openspec schema fork`, custom artifacts, artifact dependencies, schema templates, `schema.yaml` format
- **TaskBoard Evolution:** Fork the default `spec-driven` schema into a `rapid` schema (proposal → tasks only) for small changes. Create a `research` schema (research → proposal → specs → tasks) for bigger features. Use the rapid schema for a small fix
- **Evaluation Criteria:**
  - `taskboard/openspec/schemas/rapid/` exists with `schema.yaml` and templates
  - `taskboard/openspec/schemas/research/` exists
  - A change was created using the `rapid` schema
  - Student can explain when to use each schema
- **Key Files:** `openspec/schemas/rapid/schema.yaml`, `openspec/schemas/research/schema.yaml`

---

## Module 4: Real-World Application (Lessons 13–15)

### Lesson 13: Full Feature — Auth System with OpenSpec
- **Objectives:** Apply the complete OpenSpec workflow to a complex, multi-part feature
- **Concepts:** Breaking large features into multiple changes, spec dependencies between changes, maintaining coherence across related changes
- **TaskBoard Evolution:** Build the auth system as 2-3 connected changes: "add-user-model", "add-auth-endpoints" (login/register/logout), "add-auth-middleware" (protecting routes). Each change references the previous one's specs
- **Evaluation Criteria:**
  - Feature is broken into logical, sequential changes
  - Each change references previous changes in its proposal
  - Specs are coherent across all auth changes
  - Auth system works end-to-end: register, login, protected routes, logout
  - All changes are archived with proper spec merging
- **Key Files:** Multiple change folders, `src/models/user.ts`, `src/routes/auth.ts`, `src/middleware/auth.ts`

### Lesson 14: Refactoring with Specs — Changing Existing Code Safely
- **Objectives:** Use OpenSpec to plan and execute a refactor on existing code
- **Concepts:** Refactor proposals, delta specs for behavior preservation, "same behavior, different structure", verifying no regressions
- **TaskBoard Evolution:** Refactor the route handlers — extract validation logic into a shared middleware, restructure file organization. Use delta specs to ensure behavior doesn't change
- **Evaluation Criteria:**
  - Refactor proposal clearly states "behavior preserved, structure changed"
  - Delta specs use MODIFIED sections to document structural changes
  - Design explains the new structure and why it's better
  - Code refactor matches the spec — no new behavior added
  - Existing functionality still works after refactor
- **Key Files:** Refactor change artifacts, restructured `src/` folder

### Lesson 15: Course Retrospective — Your OpenSpec Playbook
- **Objectives:** Review the entire archive, extract patterns, create a personal SDD playbook
- **Concepts:** Archive review, pattern recognition, personal workflow preferences, when to use OpenSpec vs when to skip it, teaching others
- **TaskBoard Evolution:** Review all archived changes. Create a `PLAYBOOK.md` in the project root documenting: personal best practices, preferred schemas for different change sizes, lessons learned, template customizations
- **Evaluation Criteria:**
  - `taskboard/PLAYBOOK.md` exists with meaningful content
  - Playbook covers: when to use OpenSpec, preferred workflow, personal rules
  - Student can explain the SDD mindset in their own words
  - Archive shows a coherent evolution of TaskBoard from empty project to full app
  - Student has opinions about what worked and what didn't
- **Key Files:** `taskboard/PLAYBOOK.md`, complete archive review

---

## Curriculum Summary

| Module | Lessons | Focus |
|--------|---------|-------|
| 1. Foundations | 1–4 | SDD philosophy, install, first change, artifact deep dive |
| 2. Core Workflow | 5–8 | Incremental changes, exploration, delta specs, parallel work |
| 3. Advanced | 9–12 | Verification, archives, config, custom schemas |
| 4. Real-World | 13–15 | Complex features, refactoring, personal playbook |

**Total: 15 lessons across 4 modules**
