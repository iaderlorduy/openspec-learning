## Why

TaskBoard needs a foundational data model for Boards — the top-level entity that groups columns and cards. Without a Board model, there is no structure to organize tasks. This is the first building block of the Kanban system.

## What Changes

- Add a `Board` TypeScript interface with properties: id, name, description, createdAt, updatedAt
- Add an in-memory `BoardRepository` that supports CRUD operations (create, read, update, delete, list)
- Add a unique ID generation utility for board instances

## Capabilities

### New Capabilities
- `board-model`: Defines the Board entity interface, validation rules, and in-memory persistence with full CRUD operations

### Modified Capabilities
_(none — this is the first capability in the project)_

## Impact

- **Code**: New files under `src/models/` and `src/repositories/`
- **APIs**: No API layer yet — this change is data-layer only
- **Dependencies**: No new external dependencies (uses built-in `crypto.randomUUID()`)
