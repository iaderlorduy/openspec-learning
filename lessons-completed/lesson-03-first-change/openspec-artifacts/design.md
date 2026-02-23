## Context

TaskBoard is a greenfield TypeScript project with no existing data layer. The current codebase consists of a single `src/index.ts` entry point. This design establishes the foundational patterns for models and repositories that future entities (columns, cards, labels) will follow.

## Goals / Non-Goals

**Goals:**
- Define a clean `Board` interface as the canonical data shape
- Implement an in-memory repository with CRUD operations
- Establish file/folder conventions (`src/models/`, `src/repositories/`) for future entities
- Keep the data layer independent of any transport layer (HTTP, CLI, etc.)

**Non-Goals:**
- Persistent storage (database, file-based) — in-memory is sufficient for now
- API endpoints or HTTP layer — that's a separate change
- Relationships to other entities (columns, cards) — those come later
- Authentication or authorization

## Decisions

### 1. Plain interfaces over classes for the Board model
**Choice**: Use a TypeScript `interface Board` rather than a `class Board`.
**Rationale**: Interfaces are lighter, serialization-friendly, and avoid the complexity of class instantiation. The repository handles creation logic, so the model itself doesn't need methods.
**Alternative considered**: Class with constructor validation — rejected because it couples validation to instantiation and makes serialization harder.

### 2. Repository pattern for data access
**Choice**: A `BoardRepository` class that encapsulates a `Map<string, Board>` and exposes `create`, `getById`, `getAll`, `update`, `delete` methods.
**Rationale**: The repository pattern decouples data access from business logic, making it easy to swap in-memory storage for a database later without changing consumers.
**Alternative considered**: Simple exported functions operating on a module-level Map — rejected because it's harder to test and doesn't support multiple instances.

### 3. `crypto.randomUUID()` for ID generation
**Choice**: Use Node.js built-in `crypto.randomUUID()` for generating board IDs.
**Rationale**: No external dependency needed. UUIDs are universally unique, which avoids collisions and works well if storage is ever distributed.
**Alternative considered**: Auto-incrementing integers — rejected because they don't survive repository resets and aren't portable across storage backends.

### 4. Validation at repository boundary
**Choice**: Validate board data (e.g., non-empty name) inside the repository's `create` and `update` methods, throwing descriptive errors on failure.
**Rationale**: Centralizes validation in one place rather than relying on callers to validate. Keeps the model interface clean.
**Alternative considered**: Separate validator module — overkill for a single entity; can extract later if validation rules grow.

## Risks / Trade-offs

- **In-memory data is lost on restart** → Acceptable for this phase. The repository interface is designed so a persistent implementation can replace it later.
- **No concurrency control** → Single-process Node.js with synchronous Map operations means no race conditions for now. Will need revisiting if async storage is added.
- **Tight coupling to UUID format** → IDs are typed as `string`, so switching ID strategies later requires no interface change.
