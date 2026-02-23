## Why

The Board system currently allows organizing work into columns, but it lacks the fundamental unit of work: the Card. Without Cards, users cannot represent individual tasks, assign owners, set priorities, or track progress within a Board.

The Card is the most interacted-with entity in the system — every user action (creating tasks, moving between columns, assigning, filtering) revolves around it. Its correct implementation is critical for user experience and data integrity.

**Problems:**
- Boards exist but contain no actionable work units
- There is no way to represent priority, status, assignment, or due dates
- There is no relationship between work and its location within the board (Board → Column → Card)

## What Changes

- Add a `Card` TypeScript interface with 12 properties: `id`, `title`, `description`, `status` (enum), `priority` (enum), `assignee`, `boardId`, `columnId`, `dueDate`, `labels`, `createdAt`, `updatedAt`
- Add `CardStatus` enum: `"todo"`, `"in_progress"`, `"done"`
- Add `CardPriority` enum: `"urgent"`, `"high"`, `"medium"`, `"low"`
- Add a `CardRepository` with full CRUD operations (create, getById, getAll, update, delete)
- Add filtering by `status`, `priority`, `assignee`, `labels`, and `boardId`
- Add ordering by priority and creation date
- Add business validations: required title, valid enums, existing board reference

**Out of scope:**
- Drag & drop between columns (requires Column model)
- Comments or activity history on Cards
- File attachments
- Due date notifications
- User/role permissions

## Capabilities

### New Capabilities
- `card-model`: Defines the Card entity interface, status/priority enums, validation rules, in-memory persistence with CRUD operations, filtering, and ordering

### Modified Capabilities
_(none — board-model requirements remain unchanged; Card references boardId but does not alter Board behavior)_

## Impact

- **Code**: New files under `src/models/` (card.ts) and `src/repositories/` (card-repository.ts). Updates to barrel exports
- **APIs**: No API layer yet — this change is data-layer only, mirroring the Board model pattern
- **Dependencies**: No new external dependencies. Reuses `crypto.randomUUID()` for ID generation
- **Existing code**: BoardRepository is used for validation (verifying boardId exists) — introduces a runtime dependency between repositories
