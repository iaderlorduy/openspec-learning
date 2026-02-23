## Context

TaskBoard has a working Board model with an in-memory repository following the interface + repository pattern. The Card is the second entity, significantly more complex than Board: 12 properties including two enums (status, priority), nullable fields (assignee, dueDate), an array field (labels), and foreign key references (boardId, columnId). The Card repository must also support filtering and ordering — capabilities the Board repository did not need.

## Goals / Non-Goals

**Goals:**
- Define a `Card` interface and supporting types (`CardStatus`, `CardPriority`, `CreateCardInput`) consistent with the Board model pattern
- Implement a `CardRepository` with CRUD, filtering, and ordering
- Validate business rules: required title, valid enums, board existence check
- Keep the architecture extensible for future Column integration

**Non-Goals:**
- Column existence validation (Column model does not exist yet — `columnId` is stored but not validated)
- Cascading deletes (deleting a Board does not auto-delete its Cards)
- Pagination or cursor-based listing
- Full-text search across card fields

## Decisions

### 1. String union types over TypeScript enums for status and priority
**Choice**: Use `type CardStatus = "todo" | "in_progress" | "done"` and `type CardPriority = "urgent" | "high" | "medium" | "low"` as string union types with companion const arrays for runtime validation.
**Rationale**: String unions are simpler to serialize (plain strings in JSON), produce cleaner type errors, and avoid the quirks of TypeScript enums (reverse mapping, nominal typing). A const array (`CARD_STATUSES`) provides runtime validation without duplicating values.
**Alternative considered**: TypeScript `enum CardStatus { Todo = "todo", ... }` — rejected because enums add complexity without benefit for simple string values, and they don't serialize as cleanly.

### 2. Dependency injection for board validation
**Choice**: `CardRepository` receives a `BoardRepository` instance via constructor injection to validate that `boardId` references an existing board on create/update.
**Rationale**: Avoids tight coupling to a specific BoardRepository instance or global state. Makes testing easy — inject a mock. Follows the same pattern we'll need when Column validation is added.
**Alternative considered**: Validate boardId at a service layer above the repository — rejected because it splits validation logic across layers and the repository already owns data integrity for Board model.
**Alternative considered**: No validation (store boardId as opaque string) — rejected because orphaned cards with invalid boardIds would violate data integrity.

### 3. Filter object pattern for querying cards
**Choice**: A `CardFilter` type with optional fields (`status?`, `priority?`, `assignee?`, `boardId?`, `labels?`) passed to a `find(filter: CardFilter)` method. All conditions are AND-combined. The `labels` filter matches cards that contain *any* of the specified labels.
**Rationale**: A single filter object is composable, extensible (add new fields without changing the method signature), and avoids a combinatorial explosion of `getByStatus`, `getByPriority`, `getByBoardId` methods.
**Alternative considered**: Separate methods per filter dimension — rejected because it doesn't support combined filters (e.g., "urgent cards assigned to Alice in board X").

### 4. Sorting by priority weight then creation date
**Choice**: Define a priority weight map (`urgent: 0, high: 1, medium: 2, low: 3`) and sort ascending (urgent first). Cards with the same priority are sorted by `createdAt` ascending (oldest first).
**Rationale**: Priority weight provides a natural ordering. Secondary sort by creation date gives a stable, predictable ordering within the same priority level — older tasks surface first (FIFO within priority).
**Alternative considered**: Sort by createdAt only — rejected because it ignores urgency. Alternative: configurable sort — rejected as over-engineering for this phase.

### 5. columnId stored but not validated
**Choice**: `columnId` is a required string field stored on the Card, but no validation checks whether the column exists (since the Column model doesn't exist yet).
**Rationale**: Cards need to track their column position from day one so the data structure is ready when Column is implemented. Validating a non-existent entity would require a placeholder. Storing without validation is pragmatic — the Column change will add validation via a delta spec.
**Alternative considered**: Make columnId optional/nullable — rejected because every card must logically belong to a column in a Kanban board; making it optional would create an invalid state.

## Risks / Trade-offs

- **Orphaned cards when a Board is deleted** → No cascading delete. Mitigation: future change can add cascade or prevent board deletion when cards exist. For now, documented as known limitation.
- **columnId references may be invalid** → Accepted until Column model is implemented. Mitigation: Column change will add validation and a migration step.
- **BoardRepository dependency creates coupling** → Mitigated by constructor injection. If the interface is extracted later, CardRepository depends on the abstraction, not the concrete class.
- **In-memory filtering scans all cards** → O(n) per query. Acceptable for in-memory storage; if volume grows, indexing can be added at the storage layer without changing the repository interface.
- **No pagination** → `find()` returns all matching cards. Acceptable for in-memory use. Pagination is a non-goal for this change.
